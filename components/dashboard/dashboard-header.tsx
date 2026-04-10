import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, Pressable, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, FontSize, Spacing, BorderRadius } from '@constants/theme';
import { useAuthStore } from '@lib/stores/auth.store';

export function DashboardHeader() {
  const { user, logout } = useAuthStore();
  const [menuVisible, setMenuVisible] = useState(false);

  // Determine if the user is female for the "Bem vindo" greeting, 
  // or just use generic "Olá" if we don't know. The user requested "Bem vinda".
  const greeting = 'Bem vindo(a)'; 

  const handleLogout = () => {
    setMenuVisible(false);
    logout();
  };

  const handleSettings = () => {
    setMenuVisible(false);
    router.push('/modals/settings');
  };

  const menuOptions = [
    { label: 'Relatório', icon: 'bar-chart-outline', onPress: () => setMenuVisible(false) },
    { label: 'Configurações', icon: 'settings-outline', onPress: handleSettings },
    { label: 'Sair', icon: 'log-out-outline', onPress: handleLogout, color: Colors.expense },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={styles.logoContainer}>
          <Ionicons name="wallet" size={24} color={Colors.income} />
        </View>
        <View>
          <Text style={styles.greetingText}>{greeting},</Text>
          <Text style={styles.userNameText}>{user?.name ?? 'Usuário'}</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.menuButton} 
        onPress={() => setMenuVisible(true)}
        activeOpacity={0.7}
      >
        <Ionicons name="ellipsis-vertical" size={24} color={Colors.textPrimary} />
      </TouchableOpacity>

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable 
          style={styles.modalOverlay} 
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.menuContainer}>
            {menuOptions.map((option, index) => (
              <TouchableOpacity
                key={option.label}
                style={[
                  styles.menuItem,
                  index < menuOptions.length - 1 && styles.menuItemSeparator
                ]}
                onPress={option.onPress}
              >
                <Ionicons 
                  name={option.icon as any} 
                  size={20} 
                  color={option.color || Colors.textPrimary} 
                />
                <Text style={[
                  styles.menuItemText,
                  { color: option.color || Colors.textPrimary }
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    backgroundColor: Colors.bg,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  greetingText: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    fontWeight: '500',
  },
  userNameText: {
    color: Colors.textPrimary,
    fontSize: FontSize.base,
    fontWeight: '700',
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 60, // Adjust based on header height
    paddingRight: Spacing.md,
  },
  menuContainer: {
    backgroundColor: Colors.cardElevated,
    borderRadius: BorderRadius.md,
    width: 180,
    padding: Spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  menuItemSeparator: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  menuItemText: {
    fontSize: FontSize.base,
    fontWeight: '500',
  },
});
