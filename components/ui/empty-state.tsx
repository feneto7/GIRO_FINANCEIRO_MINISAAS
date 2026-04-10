import React from 'react';
import { View, Text } from 'react-native';
import { Colors, FontSize, Spacing } from '@constants/theme';
import { Feather } from '@expo/vector-icons';

interface EmptyStateProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  message: string;
}

export function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl, gap: Spacing.md }}>
      <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: Colors.cardElevated, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xs }}>
        <Feather name={icon} size={32} color={Colors.textMuted} />
      </View>
      <Text style={{ color: Colors.textSecondary, fontSize: FontSize.lg, fontWeight: '600', textAlign: 'center' }}>
        {title}
      </Text>
      <Text style={{ color: Colors.textMuted, fontSize: FontSize.sm, textAlign: 'center', maxWidth: 260 }}>
        {message}
      </Text>
    </View>
  );
}
