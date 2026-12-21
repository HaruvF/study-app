# Study

[Download Study.apk for Android](https://github.com/HaruvF/study-app/releases/latest/download/Study.apk) · [All releases](https://github.com/HaruvF/study-app/releases)

Offline Android quizzes for Developmental Psychology I. Install Study.apk on Android 7 or later. Keep the same signing key and package name for updates. Uninstalling or clearing app data removes progress.

Each question keeps its latest result. Accuracy is correct divided by attempted answers, excluding skips. Completed quizzes retain their individual results. Alternatives are automatically selected from other answers in the same topic.

## Build on Windows

Install Node 24, JDK 17 and Android SDK platform 35 with build tools 35.0.0 in the standard LocalAppData location. Run PowerShell from this folder.

    powershell -ExecutionPolicy Bypass -File build.ps1
    npm install --no-save --no-package-lock jsdom@26
    node test.cjs

The build generates web/bank.js from bank.md and signs Study.apk with a local development key. Keep study.jks private and backed up. Use a protected release key for distribution.
