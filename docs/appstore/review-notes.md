# App Review Notes (ミミトレ / eng-listening)

審査メモの正本。`scripts/release/appstore-spec.py` が English セクションを spec の
`reviewNotes` に入れる (asc-submit が審査情報として転記する)。ASCII 換算で
4000 文字以内 (asc-submit の上限。超過すると apply が 409 を返す)。

## English (paste into App Review Notes)

Mimitore is an English listening practice app for Japanese speakers. Short
(3-minute) lessons train learners to hear natural sound changes in spoken
English (linking, reduction, flapping, assimilation, palatalization, elision,
intrusion, and weak forms) with karaoke-style word highlighting.

- No account or sign-in is required. All 61 lessons are free, with no limit on
  the number of lessons per day.
- The premium subscription unlocks only the detailed weakness analysis on the
  Progress tab. Billing goes through Apple in-app purchases managed with
  RevenueCat: JPY 680 per month, or JPY 4,800 per year (the yearly plan includes
  a 7-day free trial). Subscriptions auto-renew and can be cancelled in App Store
  settings at least 24 hours before renewal.
- The microphone permission is used only to record the user's own voice for
  shadowing practice, so they can compare it with the lesson audio. Recordings
  are processed on the device only and are never transmitted to any server or
  third party. Speech recognition is not used, and every feature works without
  granting microphone access.
- All lesson audio is pre-generated AI speech (Google Cloud TTS, Neural2 voices)
  with original scripts. There is no user-generated content, no chat, no
  messaging, and no unrestricted web browsing.
- New in version 1.1: the app collects anonymous usage data with Firebase
  Analytics (Google Analytics for Firebase) — screen views, lesson completion,
  and feature usage. The data is not linked to the user's identity. Firebase
  Crashlytics collects crash diagnostics, and Firebase Performance Monitoring
  collects app performance metrics, to improve stability. The app shows no ads,
  does not use the advertising identifier (IDFA), and does not track users
  across other companies' apps or websites.

New in version 1.2: three lessons focusing on assimilation, intrusion, and weak forms.

New in version 1.3: manual customization for the personal curriculum on the home screen (focus types and difficulty level), with one analytics event (`curriculum_customized`) using existing Firebase Analytics.

New in version 1.6: post-lesson mini listening quiz (up to 2 fill-in-the-blank items); missed phrases are saved locally to the difficult phrases review queue.

New in version 1.7: on-device resume prompt ("文 N から再開" / "先頭から") when returning to an unfinished lesson.

New in version 1.22: three new pre-generated AI lessons (total 18) expand practice for assimilation, intrusion, and weak forms on iPhone and Apple Watch. All lessons remain free, with no changes to permissions, billing, or analytics.

New in version 1.23: three new pre-generated AI lessons (total 21) expand practice for elision, reduction, and palatalization on iPhone and Apple Watch. All lessons remain free, with no changes to permissions, billing, or analytics.

New in version 1.25: an optional daily study reminder scheduled with local notifications on the device (no push server). Notification permission is requested only after an in-app explanation when the user opts in (no new Info.plist usage descriptions). Reminder usage events use existing Firebase Analytics with no changes to billing or App Privacy data categories.

New in versions 1.26-1.33: 32 additional pre-generated AI lessons (total 53) were added on iPhone and Apple Watch. All lessons remain free, with no changes to permissions, billing, or analytics.

New in version 1.35: the App Store description and promotional text (Japanese) were updated to match the current content (53 lessons, 8 types of sound changes). No change to the app's features, lessons, permissions, billing, or analytics.

New in version 1.36: four additional pre-generated AI lessons (total 57) expand practice for flapping and reduction on iPhone and Apple Watch. The Japanese description and promotional text were updated to match (57 lessons, 823 annotations). No changes to permissions, billing, or analytics.

New in version 1.37: four additional pre-generated AI lessons (total 61) expand practice for palatalization and weak forms on iPhone and Apple Watch. The Japanese description and promotional text were updated to match (61 lessons, 908 annotations). No changes to permissions, billing, or analytics.

---
