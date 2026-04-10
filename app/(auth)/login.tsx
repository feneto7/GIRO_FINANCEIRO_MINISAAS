import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router, Link } from 'expo-router';
import { useAuthStore } from '@lib/stores/auth.store';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Colors, FontSize, Spacing } from '@constants/theme';

export default function LoginScreen() {
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin() {
    if (!email || !password) {
      setError('Preencha e-mail e senha');
      return;
    }
    setLoading(true);
    setError('');
    const ok = await login(email, password);
    setLoading(false);
    if (ok) {
      router.replace('/(tabs)/');
    } else {
      setError('E-mail ou senha incorretos');
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: Colors.bg }}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: Spacing.lg,
          gap: Spacing.xl,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <View style={{ alignItems: 'center', gap: Spacing.xs }}>
          <Text style={{ color: Colors.income, fontSize: 56, fontWeight: '900', letterSpacing: -2 }}>
            GIRO
          </Text>
          <Text style={{ color: Colors.textSecondary, fontSize: FontSize.base }}>
            Gestão financeira simplificada
          </Text>
        </View>

        {/* Form */}
        <View style={{ gap: Spacing.md }}>
          <Input
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            placeholder="seu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <Input
            label="Senha"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
            autoComplete="password"
          />
          {error ? (
            <Text style={{ color: Colors.expense, fontSize: FontSize.sm, textAlign: 'center' }}>
              {error}
            </Text>
          ) : null}
          <Button title="Entrar" onPress={handleLogin} loading={loading} variant="income" />
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: Spacing.xs }}>
          <Text style={{ color: Colors.textSecondary, fontSize: FontSize.sm }}>
            Não tem conta?
          </Text>
          <Link href="/(auth)/register">
            <Text style={{ color: Colors.accent, fontSize: FontSize.sm, fontWeight: '600' }}>
              Criar conta
            </Text>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
