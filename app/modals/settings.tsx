import React, { useState, useEffect } from 'react';
import { View, ScrollView, Text } from 'react-native';
import { router } from 'expo-router';
import { Colors, Spacing, FontSize } from '@constants/theme';
import { useAuthStore } from '@lib/stores/auth.store';
import { useSettingsStore } from '@lib/stores/settings.store';
import { Input } from '@components/ui/input';
import { Select } from '@components/ui/select';
import { Button } from '@components/ui/button';
import { CurrencyInput } from '@components/ui/currency-input';
import * as Haptics from 'expo-haptics';

const INTEREST_TYPES = [
  { label: 'Juros Simples', value: 'simple' },
  { label: 'Juros Compostos', value: 'compound' },
];

export default function SettingsModal() {
  const { user } = useAuthStore();
  const { settings, loadSettings, updateSettings } = useSettingsStore();

  const [rate, setRate] = useState('0');
  const [type, setType] = useState('simple');
  const [feeCents, setFeeCents] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) loadSettings(user.id);
  }, [user]);

  useEffect(() => {
    if (settings) {
      setRate(settings.late_interest_rate.toString());
      setType(settings.late_interest_type);
      setFeeCents(settings.late_fee_cents);
    }
  }, [settings]);

  async function handleSave() {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      await updateSettings({
        user_id: user.id,
        late_interest_rate: parseFloat(rate.replace(',', '.')) || 0,
        late_interest_type: type as 'simple' | 'compound',
        late_fee_cents: feeCents,
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch {
      setError('Erro ao salvar configurações');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.card }}
      contentContainerStyle={{ padding: Spacing.md, gap: Spacing.lg, paddingBottom: 48 }}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={{ gap: Spacing.sm }}>
        <Text style={{ color: Colors.textSecondary, fontSize: FontSize.sm, fontWeight: '700' }}>
          JUROS E MULTA POR ATRASO
        </Text>
        <View style={{ backgroundColor: Colors.card, padding: Spacing.md, borderRadius: 12, gap: Spacing.md }}>
          <Input
            label="Taxa de juros mensal (%)"
            value={rate}
            onChangeText={setRate}
            placeholder="0,00"
            keyboardType="numeric"
            hint="Cobrado proporcionalmente aos dias de atraso"
          />

          <Select
            label="Tipo de capitalização"
            options={INTEREST_TYPES}
            value={type}
            onChange={setType}
            placeholder="Selecione o tipo"
          />

          <CurrencyInput
            label="Valor da multa fixa (R$)"
            value={feeCents}
            onChange={setFeeCents}
            hint="Cobrado uma única vez após o vencimento"
          />
        </View>
      </View>

      {!!error && (
        <Text style={{ color: Colors.expense, fontSize: 13, textAlign: 'center' }}>{error}</Text>
      )}

      <Button
        title="Salvar Configurações"
        onPress={handleSave}
        loading={loading}
        variant="primary"
      />
    </ScrollView>
  );
}
