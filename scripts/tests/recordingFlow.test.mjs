// 実行: node --test scripts/tests/recordingFlow.test.mjs
// ※ .ts を直接 import するため Node 22.18+ / 23.6+ (型ストリッピング既定有効) が必要
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getRecordingElapsedSec,
  recordingErrorMessage,
  startRecorderRecording,
  stopRecorderRecording,
} from '../../src/features/player/recordingFlow.ts';

const REC_URI = 'file:///tmp/rec.m4a';

/**
 * expo-audio (iOS) の AudioRecorder の契約を模したモック。
 * - 未 prepare のまま record() しても例外を出さず no-op (issue #142 の根本原因)
 * - 停止すると durationMillis は 0 に戻る
 * - uri は録音していなくても常にファイル URL
 * - fileSize はディスク上の録音ファイルのバイト数。録音中は Math.max(1, 録音時間)、
 *   停止後は停止時点のサイズのまま残る
 */
function makeFakeRecorder() {
  let state = 'idle'; // idle | prepared | recording | stopped
  let startedAt = 0; // 録音開始時刻 (仮想時計 ms)
  let now = 0; // 仮想時計 (ms)。advance(ms) で進める
  let fileBytes = 0; // 停止した時点の録音ファイルのバイト数
  return {
    uri: REC_URI,
    async prepareToRecordAsync() {
      if (state === 'idle' || state === 'stopped') state = 'prepared';
    },
    record() {
      if (state !== 'prepared') return; // 未 prepare は no-op (例外なし)
      state = 'recording';
      startedAt = now;
    },
    async stop() {
      if (state !== 'recording') return; // 録音中でなければ no-op (例外なし)
      fileBytes = Math.max(1, Math.floor(now - startedAt));
      state = 'stopped';
    },
    getStatus() {
      const durationMs = state === 'recording' ? now - startedAt : 0;
      return {
        isRecording: state === 'recording',
        durationMillis: durationMs,
        fileSize: state === 'recording' ? Math.max(1, Math.floor(durationMs)) : fileBytes,
      };
    },
    /** 仮想時計を ms 進める (録音中ならその分だけ録音時間が伸びる) */
    advance(ms) {
      now += ms;
    },
  };
}

/** 実際の録音 (prepare → record → 1.5 秒) まで進めた recorder を返す */
async function recordingFor1500ms() {
  const recorder = makeFakeRecorder();
  assert.equal((await startRecorderRecording(recorder)).ok, true);
  recorder.advance(1500);
  return recorder;
}

// --- 1. ネイティブ契約の再現: 未 prepare の record() は無言の no-op ---
test('未 prepare のまま record() しても isRecording が false のまま (ネイティブ契約の再現)', async () => {
  const recorder = makeFakeRecorder();
  recorder.record(); // 例外も出ない
  assert.equal(recorder.getStatus().isRecording, false);
  await recorder.stop();
  assert.equal(recorder.getStatus().isRecording, false);
  // それでも uri はファイル URL を返す (録音していなくても null にならない)
  assert.equal(recorder.uri, REC_URI);
});

// --- 2. startRecorderRecording は必ず prepare してから record する ---
test('startRecorderRecording は未 prepare の recorder でも prepare → record で ok:true を返す', async () => {
  const recorder = makeFakeRecorder();
  const result = await startRecorderRecording(recorder);
  assert.deepEqual(result, { ok: true });
  assert.equal(recorder.getStatus().isRecording, true);
});

// --- 3. record() の例外 ---
test('record() が例外を投げるモックでは reason:error', async () => {
  const recorder = makeFakeRecorder();
  recorder.record = () => {
    throw new Error('RecordingDisabledException');
  };
  const result = await startRecorderRecording(recorder);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'error');
  assert.equal(recorder.getStatus().isRecording, false);
});

// --- 4. prepareToRecordAsync() の例外 ---
test('prepareToRecordAsync() が例外では reason:error (record は呼ばれない)', async () => {
  const recorder = makeFakeRecorder();
  let recordCalls = 0;
  recorder.prepareToRecordAsync = async () => {
    throw new Error('Failed to prepare recorder');
  };
  recorder.record = () => {
    recordCalls += 1;
  };
  const result = await startRecorderRecording(recorder);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'error');
  assert.equal(recordCalls, 0);
});

test('record() の後に getStatus() が true を返さなければ reason:not_recording', async () => {
  // prepare も record も例外を出さないが、実際には録音していない状態
  const recorder = makeFakeRecorder();
  recorder.record = () => {};
  const result = await startRecorderRecording(recorder);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'not_recording');
  // getStatus() が取れない場合も同じく録音できていない扱い
  const noStatus = { ...makeFakeRecorder(), getStatus: () => undefined };
  assert.equal((await startRecorderRecording(noStatus)).reason, 'not_recording');
});

// --- 5. 正常な録音 ---
test('startRecorderRecording 後 advance(1500) → stopRecorderRecording は ok:true で 1.5 秒', async () => {
  const recorder = await recordingFor1500ms();
  const result = await stopRecorderRecording(recorder);
  assert.deepEqual(result, { ok: true, uri: REC_URI, durationSec: 1.5 });
  // 停止後は durationMillis が 0 に戻る (停止前に取った値が使われている)
  assert.equal(recorder.getStatus().durationMillis, 0);
  assert.equal(recorder.getStatus().isRecording, false);
});

// --- 6. 幽霊録音は登録しない ---
test('未 prepare のまま record() して (no-op) 直後に stopRecorderRecording すると reason:no_duration (幽霊録音の不登録)', async () => {
  const recorder = makeFakeRecorder();
  recorder.advance(3000); // 録音していないのに時間だけ経過
  recorder.record(); // no-op
  const result = await stopRecorderRecording(recorder);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'no_duration');
  // uri はファイル URL のまま返る (呼び出し側が後始末できるように)。ok にはならない
  assert.equal(result.uri, REC_URI);
});

// --- 7. 0ms の録音 ---
test('recording でも 0ms のまま停止すると reason:no_duration', async () => {
  const recorder = makeFakeRecorder();
  assert.equal((await startRecorderRecording(recorder)).ok, true);
  const result = await stopRecorderRecording(recorder);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'no_duration');
  assert.equal(recorder.getStatus().isRecording, false);
});

// --- 8. ファイルが無い ---
test('duration > 0 でも fileSize 0 なら reason:no_file', async () => {
  const recorder = await recordingFor1500ms();
  const realGetStatus = recorder.getStatus.bind(recorder);
  recorder.getStatus = () => ({ ...realGetStatus(), fileSize: 0 });
  const result = await stopRecorderRecording(recorder);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'no_file');
  // 検証に失敗しても recorder は停止している (録音が残り続けない)
  assert.equal(realGetStatus().isRecording, false);
});

test('duration も fileSize もあるが uri が無ければ reason:no_uri', async () => {
  const recorder = await recordingFor1500ms();
  recorder.uri = null;
  const result = await stopRecorderRecording(recorder);
  assert.deepEqual(result, { ok: false, uri: null, reason: 'no_uri', message: result.message });
  assert.equal(recorder.getStatus().isRecording, false);
});

test('stop() が例外を投げたら reason:error', async () => {
  const recorder = await recordingFor1500ms();
  recorder.stop = async () => {
    throw new Error('stop failed');
  };
  const result = await stopRecorderRecording(recorder);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'error');
});

test('停止後の recorder はもう一度 prepare から録音を開始できる (同じ文で録り直す)', async () => {
  const recorder = await recordingFor1500ms();
  assert.equal((await stopRecorderRecording(recorder)).ok, true);
  assert.equal((await startRecorderRecording(recorder)).ok, true);
  recorder.advance(2500);
  assert.deepEqual(await stopRecorderRecording(recorder), { ok: true, uri: REC_URI, durationSec: 2.5 });
});

// --- 9. 経過秒 ---
test('getRecordingElapsedSec は recording 中は durationMillis/1000、停止後は 0', async () => {
  const recorder = makeFakeRecorder();
  assert.equal(getRecordingElapsedSec(recorder), 0); // idle
  assert.equal((await startRecorderRecording(recorder)).ok, true);
  recorder.advance(2500);
  assert.equal(getRecordingElapsedSec(recorder), 2.5);
  await stopRecorderRecording(recorder);
  assert.equal(getRecordingElapsedSec(recorder), 0);
  // getStatus() が取れない / 例外でも 0 (UI 表示用なので throw しない)
  assert.equal(getRecordingElapsedSec({ ...makeFakeRecorder(), getStatus: () => null }), 0);
  assert.equal(
    getRecordingElapsedSec({
      ...makeFakeRecorder(),
      getStatus: () => ({ isRecording: true, durationMillis: NaN, fileSize: 1 }),
    }),
    0,
  );
});

// --- 10. ユーザー向け文言 ---
const hasJapanese = (text) => /[\u3040-\u30ff\u3400-\u9fff]/.test(text); // かな・漢字
const hasAsciiLetter = (text) => /[A-Za-z]/.test(text);

async function failureResults() {
  const notRecording = makeFakeRecorder();
  notRecording.record = () => {};
  const recordThrows = makeFakeRecorder();
  recordThrows.record = () => {
    throw new Error('x');
  };
  const prepareThrows = makeFakeRecorder();
  prepareThrows.prepareToRecordAsync = async () => {
    throw new Error('x');
  };
  const ghost = makeFakeRecorder();
  ghost.record();
  const zero = makeFakeRecorder();
  await startRecorderRecording(zero);
  const noFile = await recordingFor1500ms();
  const realGetStatus = noFile.getStatus.bind(noFile);
  noFile.getStatus = () => ({ ...realGetStatus(), fileSize: 0 });
  const noUri = await recordingFor1500ms();
  noUri.uri = null;
  const stopThrows = await recordingFor1500ms();
  stopThrows.stop = async () => {
    throw new Error('x');
  };

  return [
    ['not_recording', await startRecorderRecording(notRecording)],
    ['error (開始・record)', await startRecorderRecording(recordThrows)],
    ['error (開始・prepare)', await startRecorderRecording(prepareThrows)],
    ['no_duration (未 prepare)', await stopRecorderRecording(ghost)],
    ['no_duration (0ms)', await stopRecorderRecording(zero)],
    ['no_file', await stopRecorderRecording(noFile)],
    ['no_uri', await stopRecorderRecording(noUri)],
    ['error (停止)', await stopRecorderRecording(stopThrows)],
  ];
}

test('recordingErrorMessage は理由ごとに空でない日本語文字列を返し、英字の内部 ID を含まない', async () => {
  const results = await failureResults();
  const messages = new Set();
  for (const [label, result] of results) {
    assert.equal(result.ok, false, label);
    const message = recordingErrorMessage(result);
    assert.equal(typeof message, 'string', label);
    assert.ok(message.length > 0, label);
    assert.ok(hasJapanese(message), `${label}: ${message}`);
    assert.ok(!hasAsciiLetter(message), `${label}: ${message}`);
    assert.ok(!message.includes('マイク権限'), label); // 権限の案内はここでは扱わない
    messages.add(message);
  }
  // 開始失敗 / 音声なし / ファイルなし / 停止失敗 の 4 種類に分かれる
  assert.equal(messages.size, 4);
});

// --- 11. fileSize は「停止後」に取る契約。録音中はフラッシュ前で 0 になり得る ---
test('録音中は fileSize 0・stop() 後だけ fileSize > 0 になるモックでも ok:true (fileSize を停止前に取ると落ちる)', async () => {
  const recorder = makeFakeRecorder();
  const base = recorder.getStatus.bind(recorder);
  let stopped = false;
  recorder.getStatus = () => {
    const s = base();
    return { ...s, fileSize: stopped ? s.fileSize || 4096 : 0 };
  };
  const baseStop = recorder.stop.bind(recorder);
  recorder.stop = async () => {
    await baseStop();
    stopped = true;
  };
  assert.equal((await startRecorderRecording(recorder)).ok, true);
  recorder.advance(800);
  const result = await stopRecorderRecording(recorder);
  assert.equal(result.ok, true);
  assert.equal(result.durationSec, 0.8);
});

// --- 12. 開始失敗時は recorder を止めて返す (実際に始まっていた場合の備え) ---
test('startRecorderRecording の失敗時は stop() が呼ばれる (isRecording が true を返さないモック)', async () => {
  const recorder = makeFakeRecorder();
  let stopCalls = 0;
  recorder.stop = async () => {
    stopCalls += 1;
  };
  recorder.getStatus = () => ({ isRecording: false, durationMillis: 0, fileSize: 0 });
  const result = await startRecorderRecording(recorder);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'not_recording');
  assert.equal(stopCalls, 1);
});

// --- 13. getStatus() が例外を投げても経過秒は 0 を返す ---
test('getRecordingElapsedSec は getStatus() が例外を投げたら 0', () => {
  const recorder = makeFakeRecorder();
  recorder.getStatus = () => {
    throw new Error('released');
  };
  assert.equal(getRecordingElapsedSec(recorder), 0);
});

// --- 14. reason:error のときは捕捉した例外を error に添える (呼び出し側の診断用) ---
test('stop() の例外は result.error に添えられる', async () => {
  const recorder = await recordingFor1500ms();
  const boom = new Error('boom');
  recorder.stop = async () => {
    throw boom;
  };
  const result = await stopRecorderRecording(recorder);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'error');
  assert.equal(result.error, boom);
});

// --- 15. 停止前の getStatus() が例外でも recorder は止める ---
test('停止前の getStatus() が例外を投げても stop() は呼ばれ、reason:no_duration で返る', async () => {
  const recorder = await recordingFor1500ms();
  let statusCalls = 0;
  recorder.getStatus = () => {
    statusCalls += 1;
    if (statusCalls === 1) throw new Error('released');
    return { isRecording: false, durationMillis: 0, fileSize: 1024 };
  };
  let stopped = false;
  recorder.stop = async () => {
    stopped = true;
  };
  const result = await stopRecorderRecording(recorder);
  assert.equal(stopped, true);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'no_duration');
});

// --- 16. 停止後の getStatus() が例外でも、録音時間があれば実録音として採用する ---
test('停止後の getStatus() が例外を投げても durationMillis > 0 なら ok:true (error 扱いにして録音を失わせない)', async () => {
  const recorder = await recordingFor1500ms();
  recorder.advance(300);
  let calls = 0;
  recorder.getStatus = () => {
    calls += 1;
    if (calls >= 2) throw new Error('released');
    return { isRecording: true, durationMillis: 1800, fileSize: 0 };
  };
  const result = await stopRecorderRecording(recorder);
  assert.equal(result.ok, true);
  assert.equal(result.durationSec, 1.8);
});
