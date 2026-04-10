import React, { useState, useEffect } from 'react';
import { View, ScrollView, Text } from 'react-native';
import { router } from 'expo-router';
import { Colors, Spacing } from '@constants/theme';
import { useAuthStore } from '@lib/stores/auth.store';
import { createAccountPayable } from '@lib/repositories/accounts-payable';
import { getClientsByUser, type Client } from '@lib/repositories/clients';
import { CurrencyInput } from '@components/ui/currency-input';
import { Select } from '@components/ui/select';
import { Input } from '@components/ui/input';
import { Button } from '@components/ui/button';
import * as Haptics from 'expo-haptics';

const PARCELAS = [
  { label: '1x (À vista)', value: '1' },
  { label: '2x vezes', value: '2' },
  { label: '3x vezes', value: '3' },
  { label: '4x vezes', value: '4' },
  { label: '5x vezes', value: '5' },
  { label: '6x vezes', value: '6' },
  { label: '10x vezes', value: '10' },
  { label: '12x vezes', value: '12' },
];

export default function NewPayableModal() {
  const { user } = useAuthStore();
  const [suppliers, setSuppliers] = useState<Client[]>([]);
  const [supplierId, setSupplierId] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [amountCents, setAmountCents] = useState(0);
  const [installments, setInstallments] = useState('1');
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) getClientsByUser(user.id).then(setSuppliers).catch(() => {});
  }, [user]);

  async function handleSave() {
    if (!user || amountCents <= 0) { setError('Informe um valor válido'); return; }
    const parts = dueDate.split('/');
    if (parts.length !== 3) { setError('Data inválida'); return; }
    const ts = new Date(+parts[2], +parts[1] - 1, +parts[0]).getTime();
    setLoading(true);
    setError('');
    try {
      await createAccountPayable({
        userId: user.id,
        clientId: supplierId,
        description: description || null,
        totalAmountCents: amountCents,
        installmentsQty: parseInt(installments, 10),
        firstDueDate: ts,
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch {
      setError('Erro ao salvar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  const n = parseInt(installments, 10);
  const supplierOptions = [
    { label: 'Nenhum fornecedor', value: '' },
    ...suppliers.map((c) => ({ label: c.name, value: c.id })),
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.card }}
      contentContainerStyle={{ padding: Spacing.md, gap: Spacing.lg, paddingBottom: 48 }}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
    >
      <CurrencyInput label="Valor total" value={amountCents} onChange={setAmountCents} />

      <Select
        label="Fornecedor (opcional)"
        options={supplierOptions}
        value={supplierId ?? ''}
        onChange={(v) => setSupplierId(v === '' ? null : v)}
        placeholder="Nenhum fornecedor"
      />

      <Button
        title="+ Novo fornecedor"
        onPress={() => router.push('/modals/new-client')}
        variant="outline"
      />

      <Input
        label="Descrição (opcional)"
        value={description}
        onChangeText={setDescription}
        placeholder="Ex: Aluguel"
      />

      <Select
        label="Número de parcelas"
        options={PARCELAS}
        value={installments}
        onChange={setInstallments}
      />

      <Input
        label="Primeiro vencimento (DD/MM/AAAA)"
        value={dueDate}
        onChangeText={setDueDate}
        placeholder="09/04/2026"
        keyboardType="numbers-and-punctuation"
      />

      {n > 1 && amountCents > 0 && (
        <View style={{ backgroundColor: Colors.expenseLight, borderRadius: 12, padding: Spacing.md }}>
          <Text style={{ color: Colors.expense, fontSize: 14, fontWeight: '700' }}>
            {installments}x de {(amountCents / n / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </Text>
        </View>
      )}

      {!!error && (
        <Text style={{ color: Colors.expense, fontSize: 13, textAlign: 'center' }}>{error}</Text>
      )}

      <Button
        title="Salvar Conta a Pagar"
        onPress={handleSave}
        variant="expense"
        loading={loading}
        disabled={amountCents === 0}
      />
    </ScrollView>
  );
}
