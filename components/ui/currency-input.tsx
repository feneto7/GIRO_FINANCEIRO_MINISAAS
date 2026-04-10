import React, { useState } from 'react';
import { TextInput, Text, View, type ViewStyle } from 'react-native';
import { Colors, FontSize, BorderRadius, Spacing } from '@constants/theme';

interface CurrencyInputProps {
  label?: string;
  value: number; // cents
  onChange: (cents: number) => void;
  error?: string;
  hint?: string;
  containerStyle?: ViewStyle;
  placeholder?: string;
}

export function CurrencyInput({
  label,
  value,
  onChange,
  error,
  hint,
  containerStyle,
  placeholder = '0,00',
}: CurrencyInputProps) {
  const [display, setDisplay] = useState(
    value > 0 ? (value / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : ''
  );

  function handleChange(text: string) {
    const digits = text.replace(/\D/g, '');
    if (!digits) {
      setDisplay('');
      onChange(0);
      return;
    }
    const cents = parseInt(digits, 10);
    const masked = (cents / 100).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    setDisplay(masked);
    onChange(cents);
  }

  return (
    <View style={[{ gap: Spacing.xs }, containerStyle]}>
      {label && (
        <Text style={{ color: Colors.textSecondary, fontSize: FontSize.sm, fontWeight: '500' }}>
          {label}
        </Text>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View
          style={{
            backgroundColor: Colors.cardElevated,
            borderWidth: 1,
            borderRightWidth: 0,
            borderColor: error ? Colors.expense : Colors.border,
            borderTopLeftRadius: BorderRadius.md,
            borderBottomLeftRadius: BorderRadius.md,
            paddingHorizontal: Spacing.md,
            justifyContent: 'center',
            minHeight: 52,
          }}
        >
          <Text style={{ color: Colors.textSecondary, fontSize: FontSize.base, fontWeight: '600' }}>
            R$
          </Text>
        </View>
        <TextInput
          value={display}
          onChangeText={handleChange}
          keyboardType="numeric"
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          style={{
            flex: 1,
            backgroundColor: Colors.cardElevated,
            borderWidth: 1,
            borderColor: error ? Colors.expense : Colors.border,
            borderTopRightRadius: BorderRadius.md,
            borderBottomRightRadius: BorderRadius.md,
            paddingHorizontal: Spacing.md,
            color: Colors.textPrimary,
            fontSize: FontSize.xl,
            fontWeight: '700',
            minHeight: 52,
          }}
        />
      </View>
      {error && <Text style={{ color: Colors.expense, fontSize: FontSize.xs }}>{error}</Text>}
      {!error && hint && <Text style={{ color: Colors.textMuted, fontSize: FontSize.xs }}>{hint}</Text>}
    </View>
  );
}
