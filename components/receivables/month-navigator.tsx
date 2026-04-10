import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Colors, FontSize, Spacing, BorderRadius } from '@constants/theme';
import { formatMonth } from '@utils/date';
import { navigateMonth } from '@utils/date';
import * as Haptics from 'expo-haptics';

interface MonthNavigatorProps {
  year: number;
  month: number;
  onChange: (year: number, month: number) => void;
}

export function MonthNavigator({ year, month, onChange }: MonthNavigatorProps) {
  const date = new Date(year, month, 1);
  const label = formatMonth(date);

  function goBack() {
    Haptics.selectionAsync();
    const { year: y, month: m } = navigateMonth(year, month, -1);
    onChange(y, m);
  }

  function goForward() {
    Haptics.selectionAsync();
    const { year: y, month: m } = navigateMonth(year, month, 1);
    onChange(y, m);
  }

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.lg,
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.border,
      }}
    >
      <Pressable
        onPress={goBack}
        hitSlop={12}
        style={({ pressed }) => ({
          opacity: pressed ? 0.5 : 1,
          padding: Spacing.sm,
          borderRadius: BorderRadius.sm,
        })}
      >
        <Text style={{ color: Colors.textPrimary, fontSize: FontSize.lg }}>‹</Text>
      </Pressable>

      <Text
        style={{
          color: Colors.textPrimary,
          fontSize: FontSize.base,
          fontWeight: '700',
          textTransform: 'capitalize',
        }}
      >
        {label}
      </Text>

      <Pressable
        onPress={goForward}
        hitSlop={12}
        style={({ pressed }) => ({
          opacity: pressed ? 0.5 : 1,
          padding: Spacing.sm,
          borderRadius: BorderRadius.sm,
        })}
      >
        <Text style={{ color: Colors.textPrimary, fontSize: FontSize.lg }}>›</Text>
      </Pressable>
    </View>
  );
}
