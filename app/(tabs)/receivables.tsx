import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, Pressable, RefreshControl } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Colors, FontSize, Spacing, BorderRadius } from '@constants/theme';
import { useAuthStore } from '@lib/stores/auth.store';
import {
  getReceivableInstallmentsByMonth,
  markReceivableInstallmentPaid,
  type ReceivableInstallment,
} from '@lib/repositories/accounts-receivable';
import { MonthNavigator } from '@components/receivables/month-navigator';
import { ReceivableItem } from '@components/receivables/receivable-item';
import { EmptyState } from '@components/ui/empty-state';
import { getCurrentYearMonth } from '@utils/date';

export default function ReceivablesScreen() {
  const { user } = useAuthStore();
  const now = getCurrentYearMonth();

  const [year, setYear] = useState(now.year);
  const [month, setMonth] = useState(now.month);
  const [items, setItems] = useState<ReceivableInstallment[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    const data = await getReceivableInstallmentsByMonth(user.id, year, month);
    setItems(data);
  }, [user, year, month]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const handleTogglePaid = useCallback(
    async (id: string, currentlyPaid: boolean) => {
      await markReceivableInstallmentPaid(id, !currentlyPaid);
      load();
    },
    [load]
  );

  const totalCents = items.reduce((s, i) => s + i.amount_cents, 0);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      {/* Fixed header */}
      <View
        style={{
          paddingTop: 60,
          paddingHorizontal: Spacing.md,
          paddingBottom: Spacing.md,
          gap: Spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
        }}
      >
        <Text style={{ color: Colors.textPrimary, fontSize: FontSize.xl, fontWeight: '800' }}>
          Contas a Receber
        </Text>
        <MonthNavigator year={year} month={month} onChange={(y, m) => { setYear(y); setMonth(m); }} />

        {items.length > 0 && (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: Colors.textSecondary, fontSize: FontSize.sm }}>
              {items.length} {items.length === 1 ? 'parcela' : 'parcelas'}
            </Text>
            <Text style={{ color: Colors.income, fontSize: FontSize.base, fontWeight: '700', fontVariant: ['tabular-nums'] }}>
              {(totalCents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </Text>
          </View>
        )}
      </View>

      {/* List */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ReceivableItem item={item} onTogglePaid={handleTogglePaid} />
        )}
        contentContainerStyle={{
          padding: Spacing.md,
          gap: Spacing.sm,
          paddingBottom: 100,
          flexGrow: 1,
        }}
        ListEmptyComponent={
          <EmptyState
            icon="download"
            title="Nenhuma conta a receber"
            message="Toque no botão + para adicionar uma conta a receber neste mês"
          />
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.income} />}
      />

      {/* FAB */}
      <Pressable
        onPress={() => router.push('/modals/new-receivable')}
        style={({ pressed }) => ({
          position: 'absolute',
          bottom: 32,
          right: 20,
          backgroundColor: Colors.income,
          width: 56,
          height: 56,
          borderRadius: BorderRadius.full,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.8 : 1,
          boxShadow: '0 4px 16px rgba(0, 214, 143, 0.4)',
        })}
      >
        <Text style={{ color: '#fff', fontSize: 28, lineHeight: 32, fontWeight: '300' }}>+</Text>
      </Pressable>
    </View>
  );
}
