import React, { useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { Colors, Spacing } from '@constants/theme';
import { useAuthStore } from '@lib/stores/auth.store';
import { createClient } from '@lib/repositories/clients';
import { useClientStore } from '@lib/stores/client.store';
import { ModalHeader } from '@components/ui/modal-header';
import { Input } from '@components/ui/input';
import { Button } from '@components/ui/button';
import * as Haptics from 'expo-haptics';

export default function NewClientModal() {
  const { user } = useAuthStore();
  const { addClient } = useClientStore();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSave() {
    if (!user || !name.trim()) { setError('Informe o nome do cliente'); return; }
    setLoading(true);
    setError('');
    try {
      const newClient = await createClient(user.id, name.trim());
      addClient(newClient);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch {
      setError('Erro ao salvar cliente');
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: Colors.card }}
    >
      <ModalHeader title="Novo Cliente" />
      <ScrollView contentContainerStyle={{ padding: Spacing.md, gap: Spacing.lg }} keyboardShouldPersistTaps="handled">
        <Input
          label="Nome do cliente"
          value={name}
          onChangeText={setName}
          placeholder="Ex: João Silva"
          autoCapitalize="words"
          autoFocus
          error={error}
        />
        <Button title="Cadastrar Cliente" onPress={handleSave} loading={loading} disabled={!name.trim()} variant="primary" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
