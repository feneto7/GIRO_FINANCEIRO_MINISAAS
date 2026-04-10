import React, { useEffect } from 'react';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from '@lib/stores/auth.store';
import { Colors } from '@constants/theme';

export default function RootLayout() {
  const { user, isLoading, loadSession } = useAuthStore();

  useEffect(() => {
    loadSession();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        router.replace('/');
      } else {
        router.replace('/(auth)/login');
      }
    }
  }, [user, isLoading]);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.bg },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="modals/quick-income"
          options={{
            presentation: 'formSheet',
            headerShown: true,
            title: 'Recebimento Rápido',
            headerStyle: { backgroundColor: '#1A2635' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 18 },
          }}
        />
        <Stack.Screen
          name="modals/quick-expense"
          options={{
            presentation: 'formSheet',
            headerShown: true,
            title: 'Despesa Rápida',
            headerStyle: { backgroundColor: '#1A2635' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 18 },
          }}
        />
        <Stack.Screen
          name="modals/new-receivable"
          options={{
            presentation: 'formSheet',
            headerShown: true,
            title: 'Nova Conta a Receber',
            headerStyle: { backgroundColor: '#1A2635' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 18 },
          }}
        />
        <Stack.Screen
          name="modals/new-payable"
          options={{
            presentation: 'formSheet',
            headerShown: true,
            title: 'Nova Conta a Pagar',
            headerStyle: { backgroundColor: '#1A2635' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 18 },
          }}
        />
        <Stack.Screen
          name="modals/new-client"
          options={{
            presentation: 'formSheet',
            headerShown: true,
            title: 'Novo Cliente',
            headerStyle: { backgroundColor: '#1A2635' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 18 },
          }}
        />
        <Stack.Screen
          name="modals/settings"
          options={{
            presentation: 'formSheet',
            headerShown: true,
            title: 'Configurações',
            headerStyle: { backgroundColor: '#1A2635' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 18 },
          }}
        />
      </Stack>
    </>
  );
}
