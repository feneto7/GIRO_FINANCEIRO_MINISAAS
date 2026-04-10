import React from 'react';
import { View, Text } from 'react-native';
import { Colors, FontSize, Spacing, BorderRadius } from '@constants/theme';
import { formatCurrency } from '@utils/currency';

interface BalanceCardProps {
  projectedBalanceCents: number;
}

export function BalanceCard({ projectedBalanceCents }: BalanceCardProps) {
  const isPositive = projectedBalanceCents >= 0;
  const color = isPositive ? Colors.income : Colors.expense;

  return (
    <View
      style={{
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        borderWidth: 1,
        borderColor: isPositive ? 'rgba(0,214,143,0.2)' : 'rgba(255,61,113,0.2)',
        alignItems: 'center',
        gap: Spacing.xs,
      }}
    >
      <Text
        style={{
          color: Colors.textSecondary,
          fontSize: FontSize.sm,
          fontWeight: '500',
          textTransform: 'uppercase',
          letterSpacing: 1,
        }}
      >
        Saldo Previsto para o Final do Mês
      </Text>
      <Text
        style={{
          color,
          fontSize: FontSize.hero,
          fontWeight: '800',
          fontVariant: ['tabular-nums'],
          letterSpacing: -1,
        }}
        selectable
      >
        {formatCurrency(Math.abs(projectedBalanceCents))}
      </Text>
      {!isPositive && (
        <Text style={{ color: Colors.expense, fontSize: FontSize.sm }}>
          ⚠ Saldo projetado negativo
        </Text>
      )}
      <Text style={{ color: Colors.textMuted, fontSize: FontSize.xs }}>
        Disponível para investir ao final do mês
      </Text>
    </View>
  );
}
