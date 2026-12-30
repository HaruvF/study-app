#!/bin/sh
set -eu
cd "$(dirname "$0")"
sdk=${ANDROID_HOME:-"$HOME/Library/Android/sdk"}
export PATH="${BUILD_TOOLS:-$sdk/build-tools/35.0.0}:$PATH"
jarfile="$sdk/platforms/android-35/android.jar"
test -f study.jks || { echo "Restore the release study.jks before building." >&2; exit 1; }
mkdir -p build/classes
node prepare.cjs
aapt package -f -M AndroidManifest.xml -S res -A web -I "$jarfile" -F build/raw.apk
javac --release 8 -classpath "$jarfile" -d build/classes Main.java StudyStore.java StudyFiles.java StudyNotify.java
jar cf build/code.jar -C build/classes .
d8 --min-api 24 --lib "$jarfile" --output build build/code.jar
(cd build && aapt add raw.apk classes.dex)
zipalign -f 4 build/raw.apk build/aligned.apk
apksigner sign --ks study.jks --ks-pass pass:android --out Study.apk build/aligned.apk
apksigner verify --verbose --print-certs Study.apk
