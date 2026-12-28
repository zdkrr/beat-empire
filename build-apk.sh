#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$PWD/sdk}}"
BT="${BUILD_TOOLS:-$SDK/build-tools/34.0.0}"
[ -x "$BT/aapt2" ] || BT="$SDK/android-14"
JAR="$SDK/platforms/android-34/android.jar"
[ -f "$JAR" ] || JAR="$SDK/android-34/android.jar"
mkdir -p build/classes build/dex
rm -f build/unsigned.apk build/aligned.apk build/res.zip
"$BT/aapt2" compile --dir src/res -o build/res.zip
"$BT/aapt2" link -I "$JAR" --manifest src/AndroidManifest.xml -A src/assets -o build/unsigned.apk build/res.zip
javac -source 8 -target 8 -encoding UTF-8 -classpath "$JAR" -d build/classes src/java/com/beatempire/game/MainActivity.java
"$BT/d8" --lib "$JAR" --output build/dex $(find build/classes -name '*.class')
(cd build/dex && zip -q -u ../unsigned.apk classes.dex)
"$BT/zipalign" -f 4 build/unsigned.apk build/aligned.apk
: "${BEAT_KEYSTORE:?Set path to your own signing keystore}"
: "${BEAT_KS_PASS:?Set keystore password in environment}"
: "${BEAT_KEY_PASS:?Set key password in environment}"
export BEAT_KS_PASS BEAT_KEY_PASS
"$BT/apksigner" sign --ks "$BEAT_KEYSTORE" --ks-pass env:BEAT_KS_PASS --key-pass env:BEAT_KEY_PASS --out beat-empire-v1.5.0.apk build/aligned.apk
"$BT/apksigner" verify --verbose beat-empire-v1.5.0.apk
