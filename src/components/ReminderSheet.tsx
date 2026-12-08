import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomSheet } from '@/components/BottomSheet';
import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/theme/AppThemeProvider';
import {
  ReminderDeniedGuide,
  ReminderPrimer,
  ReminderTimePicker,
} from '@/features/reminder/components/ReminderControls';
import {
  useReminderActions,
  useReminderPermissionStatus,
  useReminderSettings,
} from '@/features/reminder/reminderStore';
import {
  type ReminderTime,
} from '@/features/reminder/reminderCore';

/**
 * 設定タブ用の「毎日の学習リマインダー」シート (Issue #92)。
 * ON/OFF・時刻ピッカー・ソフトプライマー・拒否時の OS 設定への誘導を収める。
 * OS の許可ダイアログは、プライマーを見たあとにプライマリボタンを押したときにだけ出る。
 */
export function ReminderSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  // 中身は開いている間だけマウントする (= 開くたびに保存済み設定と許可状態を読み直す)
  return (
    <BottomSheet visible={visible} title="毎日の学習リマインダー" onClose={onClose}>
      {visible ? <ReminderSheetBody /> : null}
    </BottomSheet>
  );
}

function ReminderSheetBody() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const settings = useReminderSettings();
  const { enable, update, openOsSettings } = useReminderActions();
  // 未編集の間は保存済みの時刻をそのまま表示する (読み込み完了にも追従する)
  const [editedTime, setEditedTime] = useState<ReminderTime | null>(null);
  const draft: ReminderTime = editedTime ?? { hour: settings.hour, minute: settings.minute };
  const { status, refresh: refreshPermission } = useReminderPermissionStatus();
  const [pending, setPending] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const enabled = settings.enabled;

  // 同一フレームの連打にも効くよう ref も併用する
  const busyRef = useRef(false);
  const run = async (task: () => Promise<void>) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    setMessage('');
    try {
      await task();
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  };

  const confirmEnable = () =>
    run(async () => {
      const outcome = await enable(draft, 'settings');
      setPending(false);
      // ダイアログの結果をすぐ案内へ反映する (拒否なら「設定アプリを開く」を出す)
      refreshPermission();
      if (outcome.step === 'scheduled') setMessage('お知らせを設定しました。');
      else if (outcome.step === 'error')
        setMessage('お知らせを設定できませんでした。時間をおいて再度お試しください。');
      // guide_to_os_settings は status ('denied') にもとづく案内で示す
    });

  const handleToggle = (value: boolean) => {
    if (busyRef.current) return;
    if (value) {
      if (!enabled && !denied) setPending(true);
      return;
    }
    setPending(false);
    if (enabled) {
      void run(async () => {
        const ok = await update(null, 'settings');
        setMessage(ok ? 'お知らせを止めました。' : '変更できませんでした。再度お試しください。');
      });
    }
  };

  const handleTimeChange = (time: ReminderTime) => {
    if (busyRef.current) return;
    setEditedTime(time);
    if (enabled) {
      void run(async () => {
        const ok = await update({ enabled: true, ...time }, 'settings');
        if (!ok) {
          setEditedTime(null);
          setMessage('時刻を変更できませんでした。再度お試しください。');
        }
      });
    }
  };

  // OS 側で拒否されている場合は ON のままでも案内を出す (時刻変更は予約できないため)。
  // 未 ON のときはスイッチを入れても案内だけ示す (ダイアログは出ない)
  const denied = status === 'denied';
  const primaryLabel = status === 'granted' ? 'この時刻で設定する' : '通知を許可して設定する';

  // BottomSheet は横のセーフエリアを効かせないため、ここで右側 (Duo のセンサーバー等) を空ける
  const sideInsets = { paddingLeft: insets.left, paddingRight: insets.right };

  return (
    <View style={sideInsets}>
      <View style={[styles.toggleRow, { borderBottomColor: colors.border }]}>
        <ThemedText>お知らせする</ThemedText>
        <Switch
          value={enabled || (pending && !denied)}
          onValueChange={handleToggle}
          disabled={busy || (!enabled && denied)}
          accessibilityLabel="毎日の学習リマインダー"
          trackColor={{ true: colors.primary, false: colors.border }}
        />
      </View>

      <ReminderPrimer />
      {/* 時刻ピッカーは ON (または ON にする途中) のときだけ見せる (段階開示 P2) */}
      {enabled || pending ? (
        <ReminderTimePicker
          time={draft}
          onTimeChange={handleTimeChange}
          disabled={busy || denied}
        />
      ) : null}

      {pending && !denied ? (
        <Pressable
          style={[styles.primaryButton, { backgroundColor: colors.primary }]}
          accessibilityRole="button"
          accessibilityState={{ disabled: busy, busy }}
          disabled={busy}
          onPress={() => void confirmEnable()}
        >
          <ThemedText style={{ color: colors.primaryText, fontWeight: '700' }}>
            {busy ? '設定中…' : primaryLabel}
          </ThemedText>
        </Pressable>
      ) : null}

      {denied ? <ReminderDeniedGuide onOpenOsSettings={() => void openOsSettings('settings')} /> : null}

      {message ? (
        <ThemedText variant="caption" color="muted" style={styles.message}>
          {message}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 8,
  },
  primaryButton: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  message: { marginTop: 12 },
});
