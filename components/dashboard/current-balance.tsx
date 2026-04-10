import React from 'react';
import { View, Text } from 'react-native';
import { Colors, FontSize, Spacing, BorderRadius } from '@constants/theme';
import { formatCurrency } from '@utils/currency';

interface CurrentBalanceProps {
  currentBalanceCents: number;
}

export function CurrentBalance({ currentBalanceCents }: CurrentBalanceProps) {
  const isPositive = currentBalanceCents >= 0;
  const color = isPositive ? Colors.accent : Colors.expense;

  return (
    <View
      style={{
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        gap: Spacing.xs,
        borderWidth: 1,
        borderColor: Colors.border,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <View style={{ gap: 2 }}>
        <Text
          style={{
            color: Colors.textMuted,
            fontSize: FontSize.xs,
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          }}
        >
          Saldo Atual
        </Text>
        <Text style={{ color: Colors.textSecondary, fontSize: FontSize.xs }}>
          Recebido - Pago
        </Text>
      </View>
      <Text
        style={{
          color,
          fontSize: FontSize.xl,
          fontWeight: '800',
          fontVariant: ['tabular-nums'],
        }}
        selectable
      >
        {formatCurrency(currentBalanceCents)}
      </Text>
    </View>
  );
}
