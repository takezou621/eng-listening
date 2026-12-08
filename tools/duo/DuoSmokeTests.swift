import XCTest

/// iPhone Duo smoke tests (Issue #60).
/// The Duo simulator cannot be captured with simctl screenshots headlessly,
/// so layout verification goes through XCUITest: element existence, frames,
/// and screen recordings attached to the test result.
final class DuoSmokeTests: XCTestCase {
    var app: XCUIApplication!

    override func setUpWithError() throws {
        continueAfterFailure = false
        app = XCUIApplication()
        app.launch()
    }

    private func rectStr(_ r: CGRect) -> String {
        String(format: "(%.1f,%.1f,%.1f,%.1f)", r.origin.x, r.origin.y, r.width, r.height)
    }

    private func attachScreenshot(_ name: String) {
        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        shot.name = name
        shot.lifetime = .keepAlways
        add(shot)
    }

    private func waitForLibrary(timeout: TimeInterval = 30) {
        // Seeded state goes straight to the library; a fresh install shows the
        // diagnostic intro instead. Handle both.
        let tab = app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "ホーム")).firstMatch
        if tab.waitForExistence(timeout: timeout) { return }
        let intro = app.buttons["診断をはじめる"]
        if intro.waitForExistence(timeout: 5) {
            intro.tap()
            let skip = app.buttons["スキップしてライブラリへ"]
            XCTAssertTrue(skip.waitForExistence(timeout: 10), "スキップ導線があるべき")
            skip.tap()
            XCTAssertTrue(tab.waitForExistence(timeout: 15), "ライブラリへ遷移するべき")
        }
    }

    func testLibraryOnDuo() throws {
        waitForLibrary()
        attachScreenshot("duo-library")

        // Today's pick card is one combined accessibility element.
        let card = app.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", "今日の1本")).firstMatch
        XCTAssertTrue(card.waitForExistence(timeout: 10), "ライブラリにおすすめカードが出るべき")

        for name in ["ホーム", "苦手フレーズ", "進捗", "設定"] {
            let tab = app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", name)).firstMatch
            XCTAssertTrue(tab.exists, "\(name)タブがあるべき")
        }

        // If the app build carries the insets probe, log the reported
        // safe-area insets as evidence (sensor-bar analysis).
        let probe = app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", "INSETS-PROBE")).firstMatch
        if probe.waitForExistence(timeout: 5) {
            NSLog("DUO-EVIDENCE %@", probe.label)
        }

        // Soft probe: do synthetic taps reach the app at all here?
        let progressTab = app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "進捗")).firstMatch
        progressTab.tap()
        let progressTitle = app.staticTexts["進捗"]
        let tabResponded = progressTitle.waitForExistence(timeout: 6)
        NSLog("DUO-EVIDENCE tabTapResponded=%@", tabResponded ? "YES" : "NO")
        // タップが遅れて効くことがあるため、結果にかかわらずホームへ戻してからカードを待つ
        app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "ホーム")).firstMatch.tap()
        XCTAssertTrue(card.waitForExistence(timeout: 10), "ホームにおすすめカードが戻るべき")

        // Record frames as evidence for the sensor-bar / safe-area analysis.
        let tabBar = app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "ホーム")).firstMatch
        NSLog("DUO-EVIDENCE window=%@ card=%@ firstTab=%@",
              rectStr(app.windows.firstMatch.frame),
              rectStr(card.frame),
              rectStr(tabBar.frame))
    }

    // v1.25 (#92): 設定タブのリマインダーシートとオンボーディング最終ステップが Duo で表示できること。
    // OS の許可ダイアログは出さない (プライマリーボタンは押さない)。
    func testReminderOnDuo() throws {
        // 1) 初回起動ならオンボーディングを最後まで進め、リマインダー最終ステップを確認する
        let intro = app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "診断をはじめる")).firstMatch
        var checkedStep = false
        if intro.waitForExistence(timeout: 10) {
            intro.tap()
            for _ in 0..<8 {
                let play = app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "音声を再生")).firstMatch
                XCTAssertTrue(play.waitForExistence(timeout: 10), "再生ボタンがあるべき")
            let excluded = ["再生", "スキップ", "次の", "結果", "戻る"]
            let choices = app.buttons.allElementsBoundByIndex.filter { button in
                !excluded.contains { word in button.label.localizedCaseInsensitiveContains(word) }
            }
                let choice = choices.first
                XCTAssertNotNil(choice, "選択肢があるべき")
                choice?.tap()
                let next = app.buttons.matching(NSPredicate(format: "label CONTAINS %@ OR label CONTAINS %@", "次の問題へ", "結果を見る")).firstMatch
                XCTAssertTrue(next.waitForExistence(timeout: 5))
                next.tap()
            }
            let toLibrary = app.buttons["ライブラリへ進む"]
            XCTAssertTrue(toLibrary.waitForExistence(timeout: 15), "結果画面が出るべき")
            toLibrary.tap()
            let stepTitle = app.staticTexts["毎日の学習リマインダー"]
            XCTAssertTrue(stepTitle.waitForExistence(timeout: 15), "リマインダー最終ステップが出るべき")
            let stepPrimary = app.buttons["通知を許可して設定する"]
            XCTAssertTrue(stepPrimary.exists, "ステップにプライマリーボタンがあるべき")
            attachScreenshot("duo-reminder-step")
            NSLog("DUO-EVIDENCE reminderStep window=%@ primary=%@ skip=%@",
                  rectStr(app.windows.firstMatch.frame),
                  rectStr(stepPrimary.frame),
                  rectStr(app.buttons["今は設定しないでライブラリへ"].frame))
            XCTAssertLessThanOrEqual(stepPrimary.frame.maxX, app.windows.firstMatch.frame.width - 84 + 1,
                                     "プライマリーボタン右端が右セーフエリア (84pt) の内側にあるべき")
            app.buttons["今は設定しないでライブラリへ"].tap()
            checkedStep = true
        }

        // 2) 設定タブのリマインダーシート (OS の許可ダイアログは出さない)
        waitForLibrary()
        app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "設定")).firstMatch.tap()
        let row = app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "毎日の学習リマインダー")).firstMatch
        XCTAssertTrue(row.waitForExistence(timeout: 10), "設定にリマインダー行があるべき")
        row.tap()
        let toggle = app.switches["毎日の学習リマインダー"]
        XCTAssertTrue(toggle.waitForExistence(timeout: 10), "シートにスイッチがあるべき")
        XCTAssertFalse(app.buttons["通知を許可して設定する"].exists, "プライマーの前に OS 許可ボタンは無いべき")
        attachScreenshot("duo-reminder-sheet-off")
        toggle.tap()
        let primary = app.buttons["通知を許可して設定する"]
        XCTAssertTrue(primary.waitForExistence(timeout: 5), "スイッチを ON にするとプライマリーボタンが出るべき")
        attachScreenshot("duo-reminder-sheet-pending")
        NSLog("DUO-EVIDENCE reminderSheet window=%@ primary=%@ chip=%@ stepChecked=%d",
              rectStr(app.windows.firstMatch.frame),
              rectStr(primary.frame),
              rectStr(app.buttons["20 時"].frame),
              checkedStep ? 1 : 0)
        XCTAssertLessThanOrEqual(primary.frame.maxX, app.windows.firstMatch.frame.width - 84 + 1,
                                 "プライマリーボタン右端が右セーフエリア (84pt) の内側にあるべき")
    }

    @available(iOS 16.4, *)
    func testLessonTransportBarOnDuo() throws {
        waitForLibrary()
        // Navigate by deep link: synthetic taps on combined RN elements are
        // unreliable in this headless environment, while the route is the
        // same one the card's onPress pushes (/lesson?lesson=<id>).
        app.open(URL(string: "englistening:///lesson?lesson=hotel-checkin")!)

        let next = app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "次の文")).firstMatch
        XCTAssertTrue(next.waitForExistence(timeout: 20), "レッスン下部に「次の文」があるべき")
        let play = app.buttons.matching(NSPredicate(format: "label CONTAINS %@ OR label CONTAINS %@", "再生", "一時停止")).firstMatch
        XCTAssertTrue(play.exists, "再生/一時停止ボタンがあるべき")
        attachScreenshot("duo-lesson")
        NSLog("DUO-EVIDENCE nextBtn=%@ playBtn=%@",
              rectStr(next.frame), rectStr(play.frame))
    }
}
