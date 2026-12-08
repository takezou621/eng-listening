import { useEffect, useState } from 'react';
import { AppState, Linking, Pressable, StyleSheet, View } from 'react-native';

import { DailyGoalSheet } from '@/components/DailyGoalSheet';
import { ReminderSheet } from '@/components/ReminderSheet';
import { Screen } from '@/components/Screen';
import { ThemedText } from '@/components/ThemedText';
import { APP_CONFIG } from '@/config/appConfig';
import { useRouter } from 'expo-router';
import { logEvent } from '@/features/analytics/analyticsStore';
import { formatReminderTime, isReminderEnabled } from '@/features/reminder/reminderCore';
import { loadReminderSettingsAsync, useReminderSettings } from '@/features/reminder/reminderStore';
import {
  initBillingAsync,
  restorePurchasesAsync,
  useEntitlement,
  type RestoreResult,
} from '@/features/billing/billingStore';
import { useUserData } from '@/features/library/userStore';
import {
  getRediagnosisStatus,
  loadDiagnosticHistoryAsync,
  useDiagnosticHistory,
} from '@/features/onboarding/diagnosticHistoryStore';
import {
  computeCompletedLessonCount,
  computeShadowingTotal,
  computeTotalSeconds,
  useProgressData,
} from '@/features/progress/progressStore';
import { useTheme } from '@/theme/AppThemeProvider';

function Row({
  label,
  value,
  isLast = false,
}: {
  label: string;
  value: string;
  isLast?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <View
      style={[styles.row, { borderBottomColor: colors.border }, isLast && styles.rowLast]}
    >
      <ThemedText style={styles.rowLabel} numberOfLines={2}>
        {label}
      </ThemedText>
      <ThemedText color="muted" style={styles.rowValue} numberOfLines={2}>
        {value}
      </ThemedText>
    </View>
  );
}

function LinkRow({
  label,
  value,
  onPress,
  isLast = false,
}: {
  label: string;
  value?: string;
  onPress: () => void;
  isLast?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[styles.legalRow, { borderBottomColor: colors.border }, isLast && styles.rowLast]}
    >
      <ThemedText>{label}</ThemedText>
      <ThemedText color="muted">{value ? `${value} ›` : '›'}</ThemedText>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const { scheme, colors } = useTheme();
  const { isPremium, isLoading, isAvailable } = useEntitlement();
  const { dailyGoalMinutes, setDailyGoalMinutes } = useUserData();
  const diagnosticHistory = useDiagnosticHistory();
  const progressDays = useProgressData();
  const reminder = useReminderSettings();
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [goalSheetVisible, setGoalSheetVisible] = useState(false);
  const [reminderSheetVisible, setReminderSheetVisible] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [restoreMessage, setRestoreMessage] = useState('');

  useEffect(() => {
    void initBillingAsync();
    void loadDiagnosticHistoryAsync();
    void loadReminderSettingsAsync();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') setNowMs(Date.now());
    });
    return () => sub.remove();
  }, []);

  const rediagStatus = getRediagnosisStatus(
    diagnosticHistory,
    computeCompletedLessonCount(progressDays),
    computeTotalSeconds(progressDays),
    computeShadowingTotal(progressDays),
    nowMs
  );
  const diagnosticRowValue = rediagStatus.shouldPrompt
    ? '再診断おすすめ'
    : rediagStatus.latestAttempt
      ? `前回 ${rediagStatus.latestAttempt.accuracyPercent}%`
      : undefined;

  const handleRestore = async () => {
    if (!isAvailable || restoring) return;
    setRestoreMessage('');
    setRestoring(true);
    const result: RestoreResult = await restorePurchasesAsync();
    setRestoring(false);
    if (result.restored) {
      logEvent('restore_completed', { result: result.premium ? 'restored' : 'nothing' });
    }
    if (result.restored && result.premium) {
      setRestoreMessage('プレミアムが復元されました。');
    } else if (result.restored) {
      setRestoreMessage('復元できるプレミアム購入が見つかりませんでした。');
    } else {
      setRestoreMessage('復元に失敗しました。時間をおいて再度お試しください。');
    }
  };

  return (
    <Screen>
      <ThemedText variant="title">設定</ThemedText>

      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Row
          label="現在のプラン"
          value={isLoading ? '確認中…' : isPremium ? 'プレミアム' : '無料プラン'}
        />
        <LinkRow
          label="プレミアムについて"
          onPress={() => {
            // 解約・プラン確認の導線タップ (解約意図のシグナルとして計測)
            logEvent('subscription_manage_tapped');
            router.push('/paywall');
          }}
        />
        <Pressable
          onPress={handleRestore}
          disabled={!isAvailable || isLoading || restoring}
          accessibilityRole="button"
          accessibilityLabel="購入を復元"
          style={[styles.legalRow, styles.rowLast, { borderBottomColor: colors.border }]}
        >
          <ThemedText color="primary">購入を復元</ThemedText>
          <ThemedText color="muted">{restoring ? '復元中…' : ''}</ThemedText>
        </Pressable>
      </View>
      {restoreMessage ? (
        <ThemedText variant="caption" color="muted" style={styles.note}>
          {restoreMessage}
        </ThemedText>
      ) : null}

      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <LinkRow
          label="1日の学習目標"
          value={`${dailyGoalMinutes} 分 / 日`}
          onPress={() => setGoalSheetVisible(true)}
        />
        <LinkRow
          label="毎日の学習リマインダー"
          value={isReminderEnabled(reminder) ? `毎日 ${formatReminderTime(reminder)}` : 'OFF'}
          onPress={() => setReminderSheetVisible(true)}
        />
        <LinkRow
          label="聞き取り診断をもう一度行う"
          value={diagnosticRowValue}
          onPress={() => router.push('/onboarding?mode=rediagnosis')}
          isLast
        />
      </View>

      <ThemedText variant="caption" color="muted" style={styles.groupLabel}>
        サポート
      </ThemedText>
      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <LinkRow
          label="サポートページを開く"
          onPress={() => void Linking.openURL('https://33eigo.win/support')}
        />
        <Row label="お問い合わせ" value="support@33eigo.win" isLast />
      </View>

      <ThemedText variant="caption" color="muted" style={styles.groupLabel}>
        法的情報
      </ThemedText>
      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {([
          { doc: 'privacy', label: 'プライバシーポリシー' },
          { doc: 'terms', label: '利用規約' },
          { doc: 'tokushoho', label: '特定商取引法に基づく表記' },
        ] as const).map((item, idx, arr) => (
          <LinkRow
            key={item.doc}
            label={item.label}
            onPress={() => router.push(`/legal?doc=${item.doc}`)}
            isLast={idx === arr.length - 1}
          />
        ))}
      </View>

      <ThemedText variant="caption" color="muted" style={styles.groupLabel}>
        アプリ情報
      </ThemedText>
      <View
        style={[
          styles.section,
          styles.lastSection,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Row label="テーマ" value={scheme === 'dark' ? 'ダーク (端末の設定に連動)' : 'ライト (端末の設定に連動)'} />
        <Row label="バージョン" value={`v${APP_CONFIG.version}`} isLast />
      </View>

      <DailyGoalSheet
        visible={goalSheetVisible}
        currentMinutes={dailyGoalMinutes}
        onSelectGoal={setDailyGoalMinutes}
        onClose={() => setGoalSheetVisible(false)}
      />
      <ReminderSheet visible={reminderSheetVisible} onClose={() => setReminderSheetVisible(false)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  legalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowLabel: { flexShrink: 1 },
  rowValue: { flexShrink: 1, textAlign: 'right' },
  section: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  sectionTitle: { marginTop: 20 },
  groupLabel: { marginTop: 20, marginBottom: 6, marginLeft: 4 },
  rowLast: { borderBottomWidth: 0 },
  lastSection: { marginBottom: 8 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  note: { marginTop: 8 },
});
