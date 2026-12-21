$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$sdk="$env:LOCALAPPDATA\Android\Sdk"
$b="$sdk\build-tools\35.0.0"
$jar="$sdk\platforms\android-35\android.jar"
function CheckResult { if ($LASTEXITCODE) {throw "Build failed $LASTEXITCODE"} }
New-Item -ItemType Directory -Force build/classes | Out-Null
node prepare.cjs
CheckResult
& "$b\aapt.exe" package -f -M AndroidManifest.xml -S res -A web -I $jar -F build/raw.apk
CheckResult
javac --release 8 -classpath $jar -d build/classes Main.java
CheckResult
jar cf build/code.jar -C build/classes .
CheckResult
& "$b\d8.bat" --min-api 24 --lib $jar --output build build/code.jar
CheckResult
Push-Location build
try { & "$b\aapt.exe" add raw.apk classes.dex
CheckResult } finally { Pop-Location }
& "$b\zipalign.exe" -f 4 build/raw.apk build/aligned.apk
CheckResult
if (!(Test-Path study.jks)) {
 keytool -genkeypair -keystore study.jks -alias study -storepass android -keypass android -keyalg RSA -validity 10000 -dname "CN=Study Local"
 CheckResult
}
& "$b\apksigner.bat" sign --ks study.jks --ks-pass pass:android --out Study.apk build/aligned.apk
CheckResult
& "$b\apksigner.bat" verify --verbose Study.apk
CheckResult
