import React, { useCallback, useState } from 'react';
import { SectionList, View, Text, RefreshControl } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Colors, FontSize, Spacing } from '@constants/theme';
import { useAuthStore } from '@lib/stores/auth.store';
import { getReceivableInstallmentsByMonth } from '@lib/repositories/accounts-receivable';
import { getPayableInstallmentsByMonth } from '@lib/repositories/accounts-payable';
import { getQuickTransactions } from '@lib/repositories/quick-transactions';
import { EmptyState } from '@components/ui/empty-state';
import { formatCurrency } from '@utils/currency';
import { formatDate } from '@utils/date';
import { Feather } from '@expo/vector-icons';

type FlowEntry =
  | { kind: 'income'; id: string; label: string; amount_cents: number; date: number; status?: string }
  | { kind: 'expense'; id: string; label: string; amount_cents: number; date: number; status?: string };

type Section = { title: string; data: FlowEntry[] };

function FlowItem({ item }: { item: FlowEntry }) {
  const isIncome = item.kind === 'income';
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: 8,
        padding: Spacing.md,
        borderWidth: 1,
        borderColor: Colors.border,
        gap: Spacing.sm,
      }}
    >
      <View style={{
        width: 36, height: 36, borderRadius: 18,
        backgroundColor: isIncome ? 'rgba(0,214,143,0.15)' : 'rgba(255,61,113,0.15)',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <Feather name={isIncome ? "arrow-down" : "arrow-up"} size={18} color={isIncome ? Colors.income : Colors.expense} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ color: Colors.textPrimary, fontSize: FontSize.sm, fontWeight: '600' }} numberOfLines={1}>
          {item.label}
        </Text>
        <Text style={{ color: Colors.textMuted, fontSize: FontSize.xs }}>
          {formatDate(item.date)}
          {item.status === 'paid' ? ' • Pago' : item.status === 'overdue' ? ' • Vencido' : ' • Pendente'}
        </Text>
      </View>
      <Text
        style={{
          color: isIncome ? Colors.income : Colors.expense,
          fontSize: FontSize.base,
          fontWeight: '700',
          fontVariant: ['tabular-nums'],
        }}
        selectable
      >
        {isIncome ? '+' : '-'}{formatCurrency(item.amount_cents)}
      </Text>
    </View>
  );
}

export default function FlowScreen() {
  const { user } = useAuthStore();
  const [sections, setSections] = useState<Section[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const [receivables, payables, quickTx] = await Promise.all([
      getReceivableInstallmentsByMonth(user.id, year, month),
      getPayableInstallmentsByMonth(user.id, year, month),
      getQuickTransactions(user.id),
    ]);

    const all: FlowEntry[] = [
      ...receivables.map((r) => ({
        kind: 'income' as const,
        id: r.id,
        label: r.client_name ?? r.description ?? 'A Receber',
        amount_cents: r.amount_cents,
        date: r.due_date,
        status: r.status,
      })),
      ...payables.map((p) => ({
        kind: 'expense' as const,
        id: p.id,
        label: p.client_name ?? p.description ?? 'A Pagar',
        amount_cents: p.amount_cents,
        date: p.due_date,
        status: p.status,
      })),
      ...quickTx.map((q) => ({
        kind: (q.type === 'income' ? 'income' : 'expense') as 'income' | 'expense',
        id: q.id,
        label: q.description ?? q.payment_method_name ?? (q.type === 'income' ? 'Recebimento' : 'Despesa'),
        amount_cents: q.amount_cents,
        date: q.transaction_date,
        status: 'paid',
      })),
    ].sort((a, b) => b.date - a.date);

    // Group by date
    const groups: Record<string, FlowEntry[]> = {};
    all.forEach((entry) => {
      const key = formatDate(entry.date);
      if (!groups[key]) groups[key] = [];
      groups[key].push(entry);
    });

    setSections(Object.entries(groups).map(([title, data]) => ({ title, data })));
  }, [user]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <View style={{ paddingTop: 60, paddingHorizontal: Spacing.md, paddingBottom: Spacing.md }}>
        <Text style={{ color: Colors.textPrimary, fontSize: FontSize.xl, fontWeight: '800' }}>
          Fluxo de Caixa
        </Text>
        <Text style={{ color: Colors.textSecondary, fontSize: FontSize.sm }}>
          Entradas e saídas do mês
        </Text>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FlowItem item={item} />}
        renderSectionHeader={({ section: { title } }) => (
          <View style={{ backgroundColor: Colors.bg, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs }}>
            <Text style={{ color: Colors.textMuted, fontSize: FontSize.xs, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8 }}>
              {title}
            </Text>
          </View>
        )}
        contentContainerStyle={{
          paddingHorizontal: Spacing.md,
          gap: Spacing.sm,
          paddingBottom: 100,
          flexGrow: 1,
        }}
        contentInsetAdjustmentBehavior="automatic"
        ListEmptyComponent={
          <EmptyState icon="repeat" title="Nenhum lançamento" message="Os lançamentos do mês aparecerão aqui" />
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.accent} />}
      />
    </View>
  );
}
