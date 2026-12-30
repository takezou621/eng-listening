# App Review Notes (ミミトレ / eng-listening)

審査メモの正本。`scripts/release/appstore-spec.py` が English セクションを spec の
`reviewNotes` に入れる (asc-submit が審査情報として転記する)。ASCII 換算で
4000 文字以内 (asc-submit の上限。超過すると apply が 409 を返す)。

## English (paste into App Review Notes)

Mimitore is an English listening practice app for Japanese speakers. Short
(3-minute) lessons train learners to hear natural sound changes in spoken
English (linking, reduction, flapping, assimilation, palatalization, elision,
intrusion, and weak forms) with karaoke-style word highlighting.

- No account or sign-in is required. All 129 lessons are free, with no limit on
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

New in versions 1.22-1.48: additional pre-generated AI lessons (total 105) were added on iPhone and Apple Watch, expanding practice for all eight sound-change types. The Japanese description and promotional text were updated to match. A post-lesson mini listening quiz (1.6), an on-device resume prompt (1.7), and an optional daily study reminder scheduled with local notifications (1.25, permission requested only after an in-app explanation when the user opts in; no new Info.plist usage descriptions) were also added. No changes to permissions, billing, or analytics.

New in versions 1.49-1.50: eight additional pre-generated AI lessons (total 113) expand practice for weak forms, intrusion, reduction, and assimilation on iPhone and Apple Watch. The Japanese description and promotional text were updated to match (113 lessons, 2,060 annotations). No changes to permissions, billing, or analytics.

New in version 1.54: four additional pre-generated AI lessons (total 129) expand practice for weak forms (reduced function words) and elision (dropped consonants) on iPhone and Apple Watch. The Japanese description and promotional text were updated to match (129 lessons, 2,325 annotations). No changes to permissions, billing, or analytics.

New in version 1.53: four additional pre-generated AI lessons (total 125) expand practice for intrusion (glide sounds between vowels) and reduction on iPhone and Apple Watch. The Japanese description and promotional text were updated to match (125 lessons, 2,261 annotations). No changes to permissions, billing, or analytics.

New in version 1.52: four additional pre-generated AI lessons (total 121) expand practice for palatalization and assimilation on iPhone and Apple Watch. The Japanese description and promotional text were updated to match (121 lessons, 2,172 annotations). No changes to permissions, billing, or analytics.

---
