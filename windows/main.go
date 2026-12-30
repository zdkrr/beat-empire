//go:build windows

package main

import (
	"crypto/rand"
	"embed"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"io/fs"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"syscall"
	"unsafe"

	webview2 "github.com/jchv/go-webview2"
)

//go:embed assets
var bundle embed.FS

func alert(text string) {
	u := syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW")
	t, _ := syscall.UTF16PtrFromString(text)
	c, _ := syscall.UTF16PtrFromString("Beat Empire")
	u.Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(c)), 16)
}

// Start with a useful desktop size, but keep the title bar and taskbar reachable on small screens.
type rect struct{ left, top, right, bottom int32 }

func initialWindow() (int, int, uint, uint, bool) {
	user := syscall.NewLazyDLL("user32.dll")
	user.NewProc("SetProcessDPIAware").Call()
	dpi := uintptr(96)
	if get := user.NewProc("GetDpiForSystem"); get.Find() == nil {
		if v, _, _ := get.Call(); v != 0 {
			dpi = v
		}
	}
	w, h := uint(1000*dpi/96), uint(850*dpi/96)
	var r rect
	if ok, _, _ := user.NewProc("SystemParametersInfoW").Call(0x0030, 0, uintptr(unsafe.Pointer(&r)), 0); ok != 0 && r.right-r.left > 32 && r.bottom-r.top > 32 {
		aw, ah := uint(r.right-r.left), uint(r.bottom-r.top)
		if w > aw-20 {
			w = aw - 20
		}
		if h > ah-20 {
			h = ah - 20
		}
		return int(r.left) + int(aw-w)/2, int(r.top) + int(ah-h)/2, w, h, true
	}
	return 0, 0, w, h, false
}
func main() {
	runtime.LockOSThread()
	defer func() {
		if e := recover(); e != nil {
			alert(fmt.Sprint(e))
		}
	}()
	// Use a dedicated native save independent of the executable directory and local web server port.
	base := os.Getenv("LOCALAPPDATA")
	if base == "" {
		var err error
		base, err = os.UserConfigDir()
		if err != nil {
			alert("Не удалось определить папку сохранения.")
			return
		}
	}
	dir := filepath.Join(base, "BeatEmpire")
	if err := os.MkdirAll(dir, 0700); err != nil {
		alert("Не удалось создать папку сохранений: " + err.Error())
		return
	}
	save := filepath.Join(dir, "save.json")
	var mu sync.Mutex
	// Random address and secret path prevent arbitrary external pages writing this game save.
	listener, err := net.Listen("tcp4", "127.0.0.1:0")
	if err != nil {
		alert(err.Error())
		return
	}
	defer listener.Close()
	token := make([]byte, 24)
	if _, err = rand.Read(token); err != nil {
		alert(err.Error())
		return
	}
	prefix := "/" + hex.EncodeToString(token) + "/"
	assets, _ := fs.Sub(bundle, "assets")
	files := http.FileServer(http.FS(assets))
	mux := http.NewServeMux()
	origin := "http://" + listener.Addr().String()
	mux.HandleFunc(prefix+"save", func(w http.ResponseWriter, r *http.Request) {
		if r.Host != listener.Addr().String() {
			http.Error(w, "Invalid host", 403)
			return
		}
		mu.Lock()
		defer mu.Unlock()
		w.Header().Set("Cache-Control", "no-store")
		switch r.Method {
		case "GET":
			data, e := os.ReadFile(save)
			if e != nil {
				if os.IsNotExist(e) {
					w.Write([]byte(""))
					return
				}
				http.Error(w, e.Error(), 500)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			w.Write(data)
		case "POST":
			if o := r.Header.Get("Origin"); o != "" && o != origin {
				http.Error(w, "Invalid origin", 403)
				return
			}
			data, e := io.ReadAll(http.MaxBytesReader(w, r.Body, 20<<20))
			if e != nil || !json.Valid(data) {
				http.Error(w, "Invalid save", 400)
				return
			}
			var v struct {
				V int `json:"v"`
			}
			if json.Unmarshal(data, &v) != nil || (v.V != 2 && v.V != 3) {
				http.Error(w, "Invalid version", 400)
				return
			}
			tmp, e := os.CreateTemp(dir, "save-*.tmp")
			if e != nil {
				http.Error(w, e.Error(), 500)
				return
			}
			name := tmp.Name()
			defer os.Remove(name)
			_, e = tmp.Write(data)
			if e == nil {
				e = tmp.Sync()
			}
			ce := tmp.Close()
			if e == nil {
				e = ce
			}
			if e == nil {
				e = os.Rename(name, save)
			}
			if e != nil {
				http.Error(w, e.Error(), 500)
				return
			}
			w.WriteHeader(204)
		default:
			http.Error(w, "Method not allowed", 405)
		}
	})
	mux.Handle(prefix, http.StripPrefix(strings.TrimSuffix(prefix, "/"), files))
	server := &http.Server{Handler: mux}
	go server.Serve(listener)
	defer server.Close()
	x, y, width, height, hasWorkArea := initialWindow()
	view := webview2.NewWithOptions(webview2.WebViewOptions{Debug: false, AutoFocus: true, DataPath: filepath.Join(dir, "WebView2"), WindowOptions: webview2.WindowOptions{Title: "Beat Empire 1.8.2", Width: width, Height: height, Center: hasWorkArea}})
	if view == nil {
		alert("Для запуска необходим Microsoft Edge WebView2 Runtime. Установите его с официального сайта Microsoft и откройте Beat Empire снова.")
		return
	}
	defer view.Destroy()
	if hasWorkArea {
		syscall.NewLazyDLL("user32.dll").NewProc("SetWindowPos").Call(uintptr(view.Window()), 0, uintptr(x), uintptr(y), 0, 0, 0x0015)
	}
	view.Init(`(()=>{const path=` + fmt.Sprintf("%q", prefix+"save") + `;function rpc(method,value){let x=new XMLHttpRequest();x.open(method,path,false);x.send(value||null);if(x.status!==200&&x.status!==204)throw Error('Save '+x.status);return x.responseText;}window.AndroidStore={load:()=>rpc('GET'),save:(s)=>rpc('POST',s),saveNow:(s)=>rpc('POST',s)};window.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();if(typeof navigateBack==='function')navigateBack()}})})();`)
	view.Navigate(origin + prefix + "index.html")
	view.Run()
}
