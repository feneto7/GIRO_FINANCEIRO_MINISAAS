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

export default function RegisterScreen() {
  const { register } = useAuthStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleRegister() {
    if (!name || !email || !password) {
      setError('Preencha todos os campos');
      return;
    }
    if (password.length < 6) {
      setError('Senha deve ter pelo menos 6 caracteres');
      return;
    }
    setLoading(true);
    setError('');
    const ok = await register(name, email, password);
    setLoading(false);
    if (ok) {
      router.replace('/(tabs)/');
    } else {
      setError('E-mail já cadastrado');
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
        <View style={{ alignItems: 'center', gap: Spacing.xs }}>
          <Text style={{ color: Colors.income, fontSize: 56, fontWeight: '900', letterSpacing: -2 }}>
            GIRO
          </Text>
          <Text style={{ color: Colors.textSecondary, fontSize: FontSize.base }}>
            Crie sua conta
          </Text>
        </View>

        <View style={{ gap: Spacing.md }}>
          <Input label="Nome" value={name} onChangeText={setName} placeholder="Seu nome" autoCapitalize="words" />
          <Input
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            placeholder="seu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input
            label="Senha"
            value={password}
            onChangeText={setPassword}
            placeholder="Min. 6 caracteres"
            secureTextEntry
          />
          {error ? (
            <Text style={{ color: Colors.expense, fontSize: FontSize.sm, textAlign: 'center' }}>
              {error}
            </Text>
          ) : null}
          <Button title="Criar Conta" onPress={handleRegister} loading={loading} variant="income" />
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: Spacing.xs }}>
          <Text style={{ color: Colors.textSecondary, fontSize: FontSize.sm }}>
            Já tem conta?
          </Text>
          <Link href="/(auth)/login">
            <Text style={{ color: Colors.accent, fontSize: FontSize.sm, fontWeight: '600' }}>
              Entrar
            </Text>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
