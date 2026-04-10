import React, { useState, useCallback } from 'react';
import { ScrollView, View, Text, RefreshControl } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Colors, FontSize, Spacing } from '@constants/theme';
import { useAuthStore } from '@lib/stores/auth.store';
import { getReceivableSummary } from '@lib/repositories/accounts-receivable';
import { getPayableSummary } from '@lib/repositories/accounts-payable';
import { getQuickTransactionSummary } from '@lib/repositories/quick-transactions';
import { BalanceCard } from '@components/dashboard/balance-card';
import { SummaryGrid } from '@components/dashboard/summary-grid';
import { ActualsGrid } from '@components/dashboard/actuals-grid';
import { CurrentBalance } from '@components/dashboard/current-balance';
import { QuickActionButtons } from '@components/dashboard/quick-action-buttons';
import { DashboardHeader } from '@components/dashboard/dashboard-header';
import { getCurrentYearMonth } from '@utils/date';

export default function DashboardScreen() {
  const { user } = useAuthStore();
  const { year, month } = getCurrentYearMonth();

  const [data, setData] = useState({
    totalReceivable: 0,
    receivedAmount: 0,
    totalPayable: 0,
    paidAmount: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    const [rec, pay, quick] = await Promise.all([
      getReceivableSummary(user.id, year, month),
      getPayableSummary(user.id, year, month),
      getQuickTransactionSummary(user.id, year, month),
    ]);

    setData({
      totalReceivable: rec.totalCents + quick.incomeCents,
      receivedAmount: rec.receivedCents + quick.incomeCents,
      totalPayable: pay.totalCents + quick.expenseCents,
      paidAmount: pay.paidCents + quick.expenseCents,
    });
  }, [user, year, month]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const projectedBalance = data.totalReceivable - data.totalPayable;
  const currentBalance = data.receivedAmount - data.paidAmount;

  const { month: m, year: y } = getCurrentYearMonth();
  const monthLabel = new Date(y, m, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.bg }}
      contentContainerStyle={{ padding: Spacing.md, gap: Spacing.md, paddingBottom: Spacing.xxl }}
      contentInsetAdjustmentBehavior="automatic"
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.income} />}
    >
      <DashboardHeader />

      <View>
        <Text style={{ color: Colors.textMuted, fontSize: FontSize.xs, textTransform: 'capitalize' }}>
          {monthLabel}
        </Text>
      </View>

      <BalanceCard projectedBalanceCents={projectedBalance} />

      <SummaryGrid
        totalReceivableCents={data.totalReceivable}
        totalPayableCents={data.totalPayable}
      />

      <ActualsGrid
        receivedCents={data.receivedAmount}
        paidCents={data.paidAmount}
      />

      <CurrentBalance currentBalanceCents={currentBalance} />

      <View style={{ gap: Spacing.sm }}>
        <Text style={{ color: Colors.textSecondary, fontSize: FontSize.sm, fontWeight: '600' }}>
          Lançamento rápido
        </Text>
        <QuickActionButtons />
      </View>
    </ScrollView>
  );
}
