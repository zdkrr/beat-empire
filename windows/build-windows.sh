#!/bin/sh
set -eu
cd "$(dirname "$0")"
rm -rf assets
cp -R ../src/assets assets
trap 'rm -rf assets' EXIT
CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go build -trimpath -ldflags='-s -w -H=windowsgui' -o ../Beat-Empire-1.8.2-x64.exe .
