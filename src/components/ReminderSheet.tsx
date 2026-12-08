import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { BottomSheet } from '@/components/BottomSheet';
import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/theme/AppThemeProvider';
import {
  ReminderDeniedGuide,
  ReminderPrimer,
  ReminderTimePicker,
} from '@/features/reminder/components/ReminderControls';
import {
  getReminderPermissionStatusAsync,
  useReminderActions,
  useReminderSettings,
} from '@/features/reminder/reminderStore';
import {
  type ReminderPermissionStatus,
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
      {visible ? <ReminderSheetBody onClose={onClose} /> : null}
    </BottomSheet>
  );
}

function ReminderSheetBody({ onClose }: { onClose: () => void }) {
  const { colors } = useTheme();
  const settings = useReminderSettings();
  const { enable, update, openOsSettings } = useReminderActions();
  const [draft, setDraft] = useState<ReminderTime>(() => ({
    hour: settings.hour,
    minute: settings.minute,
  }));
  const [status, setStatus] = useState<ReminderPermissionStatus>('undetermined');
  const [pending, setPending] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    void getReminderPermissionStatusAsync().then(setStatus);
  }, []);

  const enabled = settings.enabled;

  const confirmEnable = async () => {
    if (busy) return;
    setBusy(true);
    setMessage('');
    const outcome = await enable(draft, 'settings');
    setBusy(false);
    if (outcome.step === 'scheduled') {
      setPending(false);
      setStatus('granted');
      setMessage('お知らせを設定しました。');
      return;
    }
    if (outcome.step === 'guide_to_os_settings') {
      setPending(false);
      setStatus('denied');
      return;
    }
    setPending(false);
    setMessage('お知らせを設定できませんでした。時間をおいて再度お試しください。');
  };

  const handleToggle = async (value: boolean) => {
    if (value) {
      if (!enabled) setPending(true);
      return;
    }
    setPending(false);
    if (enabled) {
      const ok = await update(null, 'settings');
      setMessage(ok ? 'お知らせを止めました。' : '変更できませんでした。再度お試しください。');
    }
  };

  const handleTimeChange = async (time: ReminderTime) => {
    setDraft(time);
    if (enabled) {
      const ok = await update({ enabled: true, ...time }, 'settings');
      if (!ok) setMessage('時刻を変更できませんでした。再度お試しください。');
    }
  };

  const denied = !enabled && !pending && status === 'denied';

  return (
    <>
      <View style={[styles.toggleRow, { borderBottomColor: colors.border }]}>
        <ThemedText>お知らせする</ThemedText>
        <Switch
          value={enabled || pending}
          onValueChange={(value) => void handleToggle(value)}
          disabled={busy}
          accessibilityLabel="毎日の学習リマインダー"
          trackColor={{ true: colors.primary, false: colors.border }}
        />
      </View>

      <ReminderPrimer />
      <ReminderTimePicker
        time={draft}
        onTimeChange={(time) => void handleTimeChange(time)}
        disabled={!enabled && !pending}
      />

      {pending ? (
        <Pressable
          style={[styles.primaryButton, { backgroundColor: colors.primary }]}
          accessibilityRole="button"
          disabled={busy}
          onPress={() => void confirmEnable()}
        >
          <ThemedText style={{ color: colors.primaryText, fontWeight: '700' }}>
            {busy ? '設定中…' : '通知を許可して設定する'}
          </ThemedText>
        </Pressable>
      ) : null}

      {denied ? <ReminderDeniedGuide onOpenOsSettings={() => void openOsSettings('settings')} /> : null}

      {message ? (
        <ThemedText variant="caption" color="muted" style={styles.message}>
          {message}
        </ThemedText>
      ) : null}
    </>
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
