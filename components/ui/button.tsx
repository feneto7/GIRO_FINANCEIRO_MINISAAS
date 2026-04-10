import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { Colors, FontSize, BorderRadius, Spacing } from '@constants/theme';

type Variant = 'primary' | 'income' | 'expense' | 'ghost' | 'outline';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const VARIANT_STYLES: Record<Variant, { bg: string; text: string; border?: string }> = {
  primary: { bg: Colors.accent, text: '#FFFFFF' },
  income: { bg: Colors.income, text: '#FFFFFF' },
  expense: { bg: Colors.expense, text: '#FFFFFF' },
  ghost: { bg: 'transparent', text: Colors.textSecondary },
  outline: { bg: 'transparent', text: Colors.textPrimary, border: Colors.border },
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  textStyle,
}: ButtonProps) {
  const v = VARIANT_STYLES[variant];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        {
          backgroundColor: v.bg,
          borderRadius: BorderRadius.md,
          paddingVertical: Spacing.md,
          paddingHorizontal: Spacing.lg,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: Spacing.sm,
          opacity: isDisabled ? 0.5 : pressed ? 0.85 : 1,
          borderWidth: v.border ? 1 : 0,
          borderColor: v.border,
          minHeight: 52,
        },
        style,
      ]}
    >
      {loading && <ActivityIndicator size="small" color={v.text} />}
      <Text
        style={[
          {
            color: v.text,
            fontSize: FontSize.base,
            fontWeight: '600',
          },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}
