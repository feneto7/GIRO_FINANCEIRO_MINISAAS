import React from 'react';
import { View, Text } from 'react-native';
import { Colors, FontSize, BorderRadius, Spacing } from '@constants/theme';

export type BadgeStatus = 'paid' | 'pending' | 'overdue';

const STATUS_CONFIG: Record<BadgeStatus, { label: string; color: string; bg: string }> = {
  paid: { label: 'Pago', color: Colors.statusPaid, bg: Colors.statusPaidBg },
  pending: { label: 'Pendente', color: Colors.statusPending, bg: Colors.statusPendingBg },
  overdue: { label: 'Vencido', color: Colors.statusOverdue, bg: Colors.statusOverdueBg },
};

interface BadgeProps {
  status: BadgeStatus;
}

export function Badge({ status }: BadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <View
      style={{
        backgroundColor: config.bg,
        borderRadius: BorderRadius.full,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 3,
        alignSelf: 'flex-start',
      }}
    >
      <Text
        style={{
          color: config.color,
          fontSize: FontSize.xs,
          fontWeight: '600',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        }}
      >
        {config.label}
      </Text>
    </View>
  );
}
