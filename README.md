# Study

[Download Study.apk for Android](https://github.com/HaruvF/study-app/releases/latest/download/Study.apk) · [All releases](https://github.com/HaruvF/study-app/releases)

Offline Android quizzes with 745 questions in five subjects. Tap Subjects to switch courses. Each has independent progress and history. Copy mistakes for AI includes only incorrect responses with both answers. Nothing is sent automatically. Install Study.apk on Android 7 or later. Keep the same signing key and package name for updates. Uninstalling or clearing app data removes progress.

Each question keeps its latest result. Accuracy is correct divided by attempted answers, excluding skips. Completed quizzes retain their individual results. All five courses use the supplied multiple-choice options and answer keys. The first tap locks the answer and shows immediate feedback. The new banks start with separate progress and history.

## Build on Windows

Install Node 24, JDK 17 and Android SDK platform 35 with build tools 35.0.0 in the standard LocalAppData location. Run PowerShell from this folder.

    powershell -ExecutionPolicy Bypass -File build.ps1
    npm install --no-save --no-package-lock jsdom@26
    node test.cjs

The build generates web/bank.js from courses/ and signs Study.apk with a local development key. Keep study.jks private and backed up. Use a protected release key for distribution.
