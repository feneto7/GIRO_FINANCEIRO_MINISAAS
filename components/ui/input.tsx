import React from 'react';
import {
  TextInput,
  Text,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { Colors, FontSize, BorderRadius, Spacing } from '@constants/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  containerStyle?: ViewStyle;
}

export function Input({ label, error, hint, containerStyle, style, ...props }: InputProps) {
  return (
    <View style={[{ gap: Spacing.xs }, containerStyle]}>
      {label && (
        <Text style={{ color: Colors.textSecondary, fontSize: FontSize.sm, fontWeight: '500' }}>
          {label}
        </Text>
      )}
      <TextInput
        placeholderTextColor={Colors.textMuted}
        style={[
          {
            backgroundColor: Colors.cardElevated,
            borderWidth: 1,
            borderColor: error ? Colors.expense : Colors.border,
            borderRadius: BorderRadius.md,
            paddingHorizontal: Spacing.md,
            paddingVertical: Spacing.sm + 4,
            color: Colors.textPrimary,
            fontSize: FontSize.base,
            minHeight: 52,
          },
          style,
        ]}
        {...props}
      />
      {error && (
        <Text style={{ color: Colors.expense, fontSize: FontSize.xs }}>
          {error}
        </Text>
      )}
      {!error && hint && (
        <Text style={{ color: Colors.textMuted, fontSize: FontSize.xs }}>
          {hint}
        </Text>
      )}
    </View>
  );
}
