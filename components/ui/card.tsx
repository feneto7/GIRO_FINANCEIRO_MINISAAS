import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { Colors, BorderRadius, Spacing } from '@constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevated?: boolean;
}

export function Card({ children, style, elevated = false }: CardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: elevated ? Colors.cardElevated : Colors.card,
          borderRadius: BorderRadius.lg,
          padding: Spacing.md,
          borderWidth: 1,
          borderColor: Colors.border,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
