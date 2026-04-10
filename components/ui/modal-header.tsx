import React from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { router } from 'expo-router';
import { Colors, FontSize, Spacing } from '@constants/theme';
import { Feather } from '@expo/vector-icons';

interface ModalHeaderProps {
  title: string;
  onClose?: () => void;
}

export function ModalHeader({ title, onClose }: ModalHeaderProps) {
  const handleClose = onClose ?? (() => router.back());

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingTop: Platform.OS === 'ios' ? 24 : Spacing.lg, // Safe space
        paddingBottom: Spacing.md,
        backgroundColor: Colors.card,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
        zIndex: 50,
      }}
    >
      <Text
        style={{
          color: Colors.textPrimary,
          fontSize: FontSize.lg,
          fontWeight: '800',
          letterSpacing: -0.5,
        }}
      >
        {title}
      </Text>
      <Pressable
        onPress={handleClose}
        hitSlop={16}
        style={({ pressed }) => ({
          opacity: pressed ? 0.6 : 1,
          backgroundColor: Colors.cardElevated,
          borderRadius: 16,
          width: 36,
          height: 36,
          alignItems: 'center',
          justifyContent: 'center',
        })}
      >
        <Feather name="x" size={20} color={Colors.textSecondary} />
      </Pressable>
    </View>
  );
}
