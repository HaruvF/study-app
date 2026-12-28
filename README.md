# Study

[Download Study.apk for Android](https://github.com/HaruvF/study-app/releases/latest/download/Study.apk) · [All releases](https://github.com/HaruvF/study-app/releases)

Offline Android quizzes with 745 questions in five subjects. Tap Subjects to switch courses. Each has independent progress and history. Copy mistakes for AI includes only incorrect responses with both answers. Nothing is sent automatically. Install Study.apk on Android 7 or later. Keep the same signing key and package name for updates. Uninstalling or clearing app data removes progress.

Each question keeps its latest result. Accuracy is correct divided by attempted answers, excluding skips. Completed quizzes retain their individual results. All five courses use the supplied multiple-choice options and answer keys. Confidence is optional by default. The new banks introduced in v1.2 have separate progress and history from v1.1.

Version 1.2 installs separately as Study Quiz. Keep Study installed to access older history. Back up the private study.jks from the v1.2 build for future updates.

## Build on macOS

With the release study.jks, Node, JDK 17 and Android SDK 35 with build tools 35.0.0 installed, run `./build.sh`. Set ANDROID_HOME if the SDK is outside ~/Library/Android/sdk.

## Build on Windows

Install Node 24, JDK 17 and Android SDK platform 35 with build tools 35.0.0 in the standard LocalAppData location. Run PowerShell from this folder.

    powershell -ExecutionPolicy Bypass -File build.ps1
    npm install --no-save --no-package-lock jsdom@26
    node test.cjs

The build generates web/bank.js from courses/ and signs Study.apk with a local development key. Keep study.jks private and backed up. Use a protected release key for distribution.

## Adaptive study in v1.4

Study Today draws from all subjects unless you set filters in Schedule & exams. The original 745 questions remain available through manual quizzes. Adaptive practice also includes 16 hand-written variations. Concepts → Add a variation lets each learner add their own. Settings controls profile, daily limits, length, recall before recognition, confidence and evidence thresholds. Use 1–4 for confidence and ratings, number keys for options and Enter to advance. The first choice locks in single-answer questions. Disable confidence for immediate feedback.

The bundled MIT-licensed ts-fsrs 5.4.2 browser distribution runs offline with a default desired retention of 90%. Changes to retention apply to future reviews. The review record stores parameters, rating, suggestion and FSRS output. Time estimates use 45 seconds per item. Exam readiness gives equal weight to current estimated recall and demonstrated concept mastery, with zero for unscheduled cards. Early exam practice changes evidence without advancing a future FSRS date.

Mastery uses latest unassisted success per variation (65%) and the last ten attempts (35%), scaled by distinct successes, sessions and days. Only primary concept assignments count. Evidence thresholds are explained in Settings. Editorial topic groupings, estimated difficulty and format tags are editable. Some concepts need additional application questions before Mastered is possible. Confidence charts use empirical accuracy with a minimum group size, without assigning probabilities to labels. Confusion pairs require repeated mapped distractors. The original banks generally contain answer keys without rationales. Learners can add explanations in the tracker.

Android stores new events and versioned profile state in private SQLite storage. A revision check protects writes and each attempt has a unique submission token. Original localStorage quizzes stay readable under the first profile. Unrated history contributes to concept evidence without fabricating FSRS ratings or confidence. Profiles separate progress on a shared device without authentication or sync. Clearing app data removes all profiles.

After generating the bank, run both test suites with jsdom 26 installed.

    node test.cjs
    node adaptive.test.cjs

## Study tools in v1.6

Open Study tools on the course screen. The existing manual quizzes and Study Today remain available.

- **Exam simulation** draws single-answer questions by subject and relative topic weights, preferring unseen questions within a topic. The clock continues outside the app. On return after expiry the app grades saved answers before allowing changes. Unanswered questions count as missed. The report includes topic scores, flags and answer changes. Simulations provide concept evidence without generating FSRS ratings.
- **Explain it back** asks for an explanation and an example before revealing a checklist. You can copy a feedback prompt. **Confusable concepts** adds eight pairs with 16 comparison cases.
- **Generate & import practice** copies material and recent errors for a chosen concept or the three weakest concepts. Paste the prompt into your preferred AI chat. Paste its JSON reply back into the app, compare each item with its source and check only the ones you approve. Validation checks structure, source IDs and normalized duplicate prompts. Human review is needed for factual accuracy and near duplicates.
- Use × to eliminate an option and ↶ to restore it. After an error, optionally select a reason. Study Today favors the closest available challenge from recognition through explanation, with extra attention to reported gaps. Turn this preference off in Settings. Due reviews retain priority.
- **Knowledge gaps** links each concept to practice, a tutoring prompt and a projected recall curve. **Learning patterns** includes study time, mistake breakdowns, answer changes, application performance, streaks and a weekly active-days goal. Timing and elimination data begin with this version.
- **Backup & restore** exports all local profiles, notes, sessions and study records to one unencrypted JSON file. Keep it private. Restore trusted files only (up to 32 MiB on Android). Restores add profiles without replacing existing ones. Choose a folder to enable weekly dated exports when the app returns to the home screen after seven days. It does not run in the background or delete old backups.
