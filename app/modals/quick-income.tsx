import React, { useState, useEffect } from 'react';
import { View, ScrollView, Text } from 'react-native';
import { router } from 'expo-router';
import { Colors, Spacing } from '@constants/theme';
import { useAuthStore } from '@lib/stores/auth.store';
import { createQuickTransaction } from '@lib/repositories/quick-transactions';
import { getAllPaymentMethods, type PaymentMethod } from '@lib/repositories/payment-methods';
import { ModalHeader } from '@components/ui/modal-header';
import { CurrencyInput } from '@components/ui/currency-input';
import { Select } from '@components/ui/select';
import { Button } from '@components/ui/button';
import * as Haptics from 'expo-haptics';

export default function QuickIncomeModal() {
  const { user } = useAuthStore();
  const [amountCents, setAmountCents] = useState(0);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [selectedPM, setSelectedPM] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getAllPaymentMethods().then(setPaymentMethods);
  }, []);

  async function handleSave() {
    if (!user || amountCents <= 0) return;
    setLoading(true);
    await createQuickTransaction({
      userId: user.id,
      type: 'income',
      amountCents,
      paymentMethodId: selectedPM,
    });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLoading(false);
    router.back();
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.card }}>
      <ModalHeader title="Recebimento Rápido" />
      <ScrollView contentContainerStyle={{ padding: Spacing.md, gap: Spacing.lg }}>
        <CurrencyInput label="Valor recebido" value={amountCents} onChange={setAmountCents} />

        <Select
          label="Forma de Pagamento"
          options={paymentMethods.map(pm => ({ label: pm.name, value: pm.id }))}
          value={selectedPM}
          onChange={setSelectedPM}
          placeholder="Selecione o pagamento..."
        />

        <Button
          title="Salvar Recebimento"
          onPress={handleSave}
          variant="income"
          loading={loading}
          disabled={amountCents === 0}
        />
      </ScrollView>
    </View>
  );
}
