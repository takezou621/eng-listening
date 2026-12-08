import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Chip } from '@/components/Chip';
import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/theme/AppThemeProvider';
import {
  REMINDER_HOUR_OPTIONS,
  REMINDER_MINUTE_OPTIONS,
  formatReminderTime,
  type ReminderTime,
} from '../reminderCore';

/**
 * リマインダー共通の入力部 (設定タブのシートとオンボーディング最終ステップで共用)。
 * ソフトプライマー (説明 1 文) と時刻ピッカー (時 0–23 / 分 15 分刻み) からなる。
 * ここには OS の許可ダイアログを直接出すボタンは置かない (ボタンは呼び出し側)。
 */
export function ReminderTimePicker({
  time,
  onTimeChange,
  disabled = false,
}: {
  time: ReminderTime;
  onTimeChange: (time: ReminderTime) => void;
  disabled?: boolean;
}) {
  const { colors } = useTheme();
  // 初期表示位置はマウント時の選択時刻から 1 回だけ決める (タップのたびにスクロールが飛ばないように)
  const [initialOffset] = useState(() => ({
    x: HOUR_CHIP_STEP * Math.max(time.hour - 2, 0),
    y: 0,
  }));

  return (
    <View style={[styles.pickerCard, { backgroundColor: colors.secondarySurface, borderColor: colors.border }]}>
      <ThemedText variant="caption" color="muted">
        時刻
      </ThemedText>
      {/* 時は 1 行の横スクロール。選択中の時 (既定 20 時) が初期表示の中央付近に来るよう初期位置をずらす */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
        contentOffset={initialOffset}
      >
        {REMINDER_HOUR_OPTIONS.map((hour) => (
          <Chip
            key={hour}
            label={`${hour} 時`}
            variant="outlined"
            active={time.hour === hour}
            disabled={disabled}
            onPress={() => onTimeChange({ hour, minute: time.minute })}
          />
        ))}
      </ScrollView>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {REMINDER_MINUTE_OPTIONS.map((minute) => (
          <Chip
            key={minute}
            label={`${String(minute).padStart(2, '0')} 分`}
            variant="outlined"
            active={time.minute === minute}
            disabled={disabled}
            onPress={() => onTimeChange({ hour: time.hour, minute })}
          />
        ))}
      </ScrollView>
      <ThemedText variant="caption" color="muted">
        毎日 {formatReminderTime(time)} にお知らせ
      </ThemedText>
    </View>
  );
}

export function ReminderPrimer() {
  return (
    <ThemedText variant="caption" color="muted">
      選んだ時刻に、この端末内で学習のお知らせを受け取れます。
    </ThemedText>
  );
}

/** 許可拒否時の案内。OS の設定アプリへ誘導する (ここを押してもクラッシュしない) */
export function ReminderDeniedGuide({ onOpenOsSettings }: { onOpenOsSettings: () => void }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.noticeCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <ThemedText variant="caption" color="muted">
        通知が許可されていません。端末の設定で「通知」を許可すると使えます。
      </ThemedText>
      <Pressable
        onPress={onOpenOsSettings}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityRole="button"
        accessibilityLabel="設定アプリを開く"
        style={styles.link}
      >
        <ThemedText color="primary" style={styles.linkText}>
          設定アプリを開く ›
        </ThemedText>
      </Pressable>
    </View>
  );
}

/** 時チップ 1 個の幅 (約 63pt) + gap 8 */
const HOUR_CHIP_STEP = 71;

const styles = StyleSheet.create({
  pickerCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    gap: 8,
    marginTop: 12,
  },
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noticeCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    gap: 4,
    marginTop: 12,
  },
  link: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  linkText: {
    fontWeight: '700',
  },
});
