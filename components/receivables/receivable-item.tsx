import React, { useCallback } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Colors, FontSize, Spacing, BorderRadius } from '@constants/theme';
import { Badge, type BadgeStatus } from '@components/ui/badge';
import { formatCurrency } from '@utils/currency';
import { formatDate } from '@utils/date';
import * as Haptics from 'expo-haptics';
import type { ReceivableInstallment } from '@lib/repositories/accounts-receivable';

interface ReceivableItemProps {
  item: ReceivableInstallment;
  onTogglePaid: (id: string, currentlyPaid: boolean) => void;
}

export const ReceivableItem = React.memo(function ReceivableItem({
  item,
  onTogglePaid,
}: ReceivableItemProps) {
  const isPaid = item.status === 'paid';
  const title = item.client_name ?? item.description ?? 'Sem descrição';
  const subtitle =
    item.total_installments && item.total_installments > 1
      ? `Parcela ${item.installment_number}/${item.total_installments}`
      : 'Parcela única';

  const handleToggle = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onTogglePaid(item.id, isPaid);
  }, [item.id, isPaid, onTogglePaid]);

  return (
    <View
      style={{
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        gap: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.border,
        opacity: isPaid ? 0.7 : 1,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text
            style={{
              color: Colors.textPrimary,
              fontSize: FontSize.base,
              fontWeight: '600',
              textDecorationLine: isPaid ? 'line-through' : 'none',
            }}
            numberOfLines={1}
          >
            {title}
          </Text>
          <Text style={{ color: Colors.textSecondary, fontSize: FontSize.xs }}>
            {subtitle} • Venc. {formatDate(item.due_date)}
          </Text>
        </View>
        <Text
          style={{
            color: Colors.income,
            fontSize: FontSize.md,
            fontWeight: '700',
            fontVariant: ['tabular-nums'],
            marginLeft: Spacing.sm,
          }}
          selectable
        >
          {formatCurrency(item.amount_cents)}
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Badge status={item.status as BadgeStatus} />
        <Pressable
          onPress={handleToggle}
          style={({ pressed }) => ({
            backgroundColor: isPaid ? Colors.income : Colors.cardElevated,
            borderRadius: BorderRadius.full,
            paddingHorizontal: Spacing.md,
            paddingVertical: Spacing.xs,
            opacity: pressed ? 0.7 : 1,
            borderWidth: 1,
            borderColor: isPaid ? Colors.income : Colors.border,
            minHeight: 36,
            justifyContent: 'center',
          })}
        >
          <Text
            style={{
              color: isPaid ? '#fff' : Colors.textSecondary,
              fontSize: FontSize.xs,
              fontWeight: '600',
            }}
          >
            {isPaid ? '✓ Pago' : 'Marcar Pago'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
});
