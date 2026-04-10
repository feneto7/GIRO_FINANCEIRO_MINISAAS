import React from 'react';
import { View, Text } from 'react-native';
import { Colors, FontSize, Spacing, BorderRadius } from '@constants/theme';
import { formatCurrency } from '@utils/currency';

interface SummaryGridProps {
  totalReceivableCents: number;
  totalPayableCents: number;
}

function GridCell({
  label,
  value,
  type,
}: {
  label: string;
  value: number;
  type: 'income' | 'expense';
}) {
  const color = type === 'income' ? Colors.income : Colors.expense;
  const bg = type === 'income' ? Colors.incomeLight : Colors.expenseLight;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: bg,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        gap: Spacing.xs,
        borderWidth: 1,
        borderColor: type === 'income' ? 'rgba(0,214,143,0.2)' : 'rgba(255,61,113,0.2)',
      }}
    >
      <Text style={{ color: Colors.textSecondary, fontSize: FontSize.xs, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </Text>
      <Text
        style={{ color, fontSize: FontSize.lg, fontWeight: '700', fontVariant: ['tabular-nums'] }}
        selectable
      >
        {formatCurrency(value)}
      </Text>
    </View>
  );
}

export function SummaryGrid({ totalReceivableCents, totalPayableCents }: SummaryGridProps) {
  return (
    <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
      <GridCell label="A Receber" value={totalReceivableCents} type="income" />
      <GridCell label="A Pagar" value={totalPayableCents} type="expense" />
    </View>
  );
}
