import React, { useState } from 'react';
import { View, Text, Pressable, Modal, TouchableWithoutFeedback, FlatList, Platform } from 'react-native';
import { Colors, FontSize, BorderRadius, Spacing } from '@constants/theme';
import { Feather } from '@expo/vector-icons';

interface Option {
  label: string;
  value: string;
}

interface SelectProps {
  label?: string;
  options: Option[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
}

export function Select({
  label,
  options,
  value,
  onChange,
  placeholder = 'Selecione...',
  error,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find((o) => o.value === value);

  return (
    <>
      <View style={{ gap: Spacing.xs }}>
        {label && (
          <Text style={{ color: Colors.textSecondary, fontSize: FontSize.sm, fontWeight: '500' }}>
            {label}
          </Text>
        )}

        <Pressable
          onPress={() => setIsOpen(true)}
          style={({ pressed }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: Colors.cardElevated,
            borderWidth: 1,
            borderColor: error ? Colors.expense : Colors.border,
            borderRadius: BorderRadius.md,
            paddingHorizontal: Spacing.md,
            height: 52,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Text
            style={{
              color: selectedOption ? Colors.textPrimary : Colors.textMuted,
              fontSize: FontSize.base,
              fontWeight: selectedOption ? '600' : '400',
            }}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </Text>
          <Feather name="chevron-down" size={20} color={Colors.textMuted} />
        </Pressable>

        {error && <Text style={{ color: Colors.expense, fontSize: FontSize.xs }}>{error}</Text>}
      </View>

      <Modal visible={isOpen} transparent animationType="fade" onRequestClose={() => setIsOpen(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}>
          <TouchableWithoutFeedback onPress={() => setIsOpen(false)}>
            <View style={{ flex: 1 }} />
          </TouchableWithoutFeedback>
          <View
            style={{
              backgroundColor: Colors.card,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              padding: Spacing.lg,
              paddingBottom: Platform.OS === 'ios' ? 40 : Spacing.xl,
              maxHeight: '70%',
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg }}>
              <Text style={{ color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' }}>
                {label || 'Selecione uma opção'}
              </Text>
              <Pressable
                onPress={() => setIsOpen(false)}
                style={({ pressed }) => ({
                  opacity: pressed ? 0.5 : 1,
                  backgroundColor: Colors.cardElevated,
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                })}
              >
                <Feather name="x" size={18} color={Colors.textSecondary} />
              </Pressable>
            </View>

            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    onChange(item.value);
                    setIsOpen(false);
                  }}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: Spacing.md,
                    paddingHorizontal: Spacing.sm,
                    backgroundColor: pressed ? 'rgba(255,255,255,0.05)' : 'transparent',
                    borderRadius: BorderRadius.md,
                  })}
                >
                  <Text
                    style={{
                      color: value === item.value ? Colors.accent : Colors.textPrimary,
                      fontSize: FontSize.base,
                      fontWeight: value === item.value ? '700' : '500',
                    }}
                  >
                    {item.label}
                  </Text>
                  {value === item.value && (
                    <Feather name="check" size={20} color={Colors.accent} />
                  )}
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}
