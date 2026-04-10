import React from 'react';
import { View, Text } from 'react-native';
import { Colors, FontSize, Spacing, BorderRadius } from '@constants/theme';
import { formatCurrency } from '@utils/currency';

interface ActualsGridProps {
  receivedCents: number;
  paidCents: number;
}

function ActualCell({
  label,
  value,
  type,
}: {
  label: string;
  value: number;
  type: 'income' | 'expense';
}) {
  const color = type === 'income' ? Colors.income : Colors.expense;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        gap: Spacing.xs,
        borderWidth: 1,
        borderColor: Colors.border,
      }}
    >
      <Text
        style={{
          color: Colors.textMuted,
          fontSize: FontSize.xs,
          fontWeight: '500',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          color,
          fontSize: FontSize.md,
          fontWeight: '700',
          fontVariant: ['tabular-nums'],
          opacity: 0.9,
        }}
        selectable
      >
        {formatCurrency(value)}
      </Text>
    </View>
  );
}

export function ActualsGrid({ receivedCents, paidCents }: ActualsGridProps) {
  return (
    <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
      <ActualCell label="Recebido" value={receivedCents} type="income" />
      <ActualCell label="Pago" value={paidCents} type="expense" />
    </View>
  );
}
