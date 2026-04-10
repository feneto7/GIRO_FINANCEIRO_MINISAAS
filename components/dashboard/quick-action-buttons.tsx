import React from 'react';
import { View, Pressable, Text } from 'react-native';
import { router } from 'expo-router';
import { Colors, FontSize, Spacing, BorderRadius } from '@constants/theme';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export function QuickActionButtons() {
  function handleIncome() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/modals/quick-income');
  }

  function handleExpense() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/modals/quick-expense');
  }

  return (
    <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
      <Pressable
        onPress={handleIncome}
        style={({ pressed }) => ({
          flex: 1,
          backgroundColor: pressed ? 'rgba(0,214,143,0.15)' : Colors.incomeLight,
          borderRadius: BorderRadius.lg,
          paddingVertical: Spacing.md + 2,
          alignItems: 'center',
          gap: Spacing.sm,
          borderWidth: 1,
          borderColor: 'rgba(0,214,143,0.3)',
          minHeight: 84,
          justifyContent: 'center',
        })}
      >
        <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(0,214,143,0.2)', alignItems: 'center', justifyContent: 'center' }}>
          <Feather name="arrow-down" size={16} color={Colors.income} />
        </View>
        <Text style={{ color: Colors.income, fontSize: FontSize.sm, fontWeight: '700', textAlign: 'center' }}>
          Receb. Rápido
        </Text>
      </Pressable>

      <Pressable
        onPress={handleExpense}
        style={({ pressed }) => ({
          flex: 1,
          backgroundColor: pressed ? 'rgba(255,61,113,0.15)' : Colors.expenseLight,
          borderRadius: BorderRadius.lg,
          paddingVertical: Spacing.md + 2,
          alignItems: 'center',
          gap: Spacing.sm,
          borderWidth: 1,
          borderColor: 'rgba(255,61,113,0.3)',
          minHeight: 84,
          justifyContent: 'center',
        })}
      >
        <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,61,113,0.2)', alignItems: 'center', justifyContent: 'center' }}>
          <Feather name="arrow-up" size={16} color={Colors.expense} />
        </View>
        <Text style={{ color: Colors.expense, fontSize: FontSize.sm, fontWeight: '700', textAlign: 'center' }}>
          Despesa Rápida
        </Text>
      </Pressable>
    </View>
  );
}
