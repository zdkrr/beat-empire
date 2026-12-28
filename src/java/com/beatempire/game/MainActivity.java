package com.beatempire.game;
import android.app.Activity;
import android.os.Bundle;
import android.graphics.Color;
import android.content.SharedPreferences;
import android.view.View;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.JavascriptInterface;

public class MainActivity extends Activity {
    private WebView web;
    private SharedPreferences prefs;
    private boolean backing;
    @Override public void onCreate(Bundle b) {
        super.onCreate(b);
        prefs = getSharedPreferences("beatempire", MODE_PRIVATE);
        getWindow().setStatusBarColor(Color.rgb(12,13,20));
        getWindow().setNavigationBarColor(Color.rgb(12,13,20));
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(12,13,20));
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setMediaPlaybackRequiresUserGesture(true);
        web.getSettings().setAllowFileAccess(true);
        web.getSettings().setAllowFileAccessFromFileURLs(false);
        web.getSettings().setAllowUniversalAccessFromFileURLs(false);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Store(), "AndroidStore");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView w, String url) { return !url.startsWith("file:///android_asset/"); }
        });
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }
    class Store {
        @JavascriptInterface public String load() { return prefs.getString("save_v3", prefs.getString("save_v2", "")); }
        @JavascriptInterface public void save(String value) { prefs.edit().putString("save_v3",value).apply(); }
        @JavascriptInterface public void saveNow(String value) { prefs.edit().putString("save_v3",value).commit(); }
    }
    @Override protected void onPause() { if(web!=null){web.evaluateJavascript("window.saveGame && window.saveGame()",null);web.onPause();} super.onPause(); }
    @Override protected void onResume() { super.onResume(); if(web!=null) web.onResume(); }
    @Override public void onBackPressed() {
        if (backing || isFinishing()) return;
        if (web == null) { finish(); return; }
        backing = true;
        web.evaluateJavascript("window.gameBack ? window.gameBack() : true", result -> {
            backing = false;
            if (!"false".equals(result)) finish();
        });
    }
}
