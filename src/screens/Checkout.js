import React, { useState } from 'react';
import { View, Text, ScrollView,
  TouchableOpacity, StyleSheet, Alert } from 'react-native';

const SERVICOS = [
  { id: '1', nome: 'Alinhamento dianteiro', valor: 80 },
  { id: '2', nome: 'Alinhamento traseiro',  valor: 60 },
  { id: '3', nome: 'Mão de obra',           valor: 40 },
];

const PAGAMENTOS = ['Pix', 'Cartão', 'Dinheiro'];

export default function Checkout({ route }) {
  const { veiculo } = route.params;
  const [pagamento, setPagamento] = useState('Pix');
  const total = SERVICOS.reduce((s, item) => s + item.valor, 0);

  function finalizar() {
    Alert.alert(
      'Serviço finalizado!',
      `Pagamento via ${pagamento}\nTotal: R$ ${total},00`,
      [{ text: 'OK' }]
    );
  }

  return (
    <ScrollView style={s.container}>
      <View style={s.vcard}>
        <Text style={s.vcardTitle}>
          {veiculo.marca} {veiculo.modelo} {veiculo.ano}
        </Text>
      </View>

      <Text style={s.sectionLabel}>SERVIÇOS</Text>
      <View style={s.card}>
        {SERVICOS.map(item => (
          <View key={item.id} style={s.row}>
            <Text style={s.itemNome}>{item.nome}</Text>
            <Text>R$ {item.valor},00</Text>
          </View>
        ))}
      </View>

      <Text style={s.sectionLabel}>PAGAMENTO</Text>
      <View style={s.chips}>
        {PAGAMENTOS.map(p => (
          <TouchableOpacity
            key={p}
            style={[s.chip, pagamento === p && s.chipActive]}
            onPress={() => setPagamento(p)}
          >
            <Text style={pagamento === p
              ? s.chipTextActive : s.chipText}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={s.totalCard}>
        <Text style={s.totalLabel}>Total</Text>
        <Text style={s.totalVal}>R$ {total},00</Text>
      </View>

      <TouchableOpacity style={s.btn} onPress={finalizar}>
        <Text style={s.btnText}>Confirmar e finalizar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  vcard: { backgroundColor: '#E6F1FB', borderRadius: 10,
    padding: 12, marginBottom: 14 },
  vcardTitle: { fontSize: 14, fontWeight: '500', color: '#0C447C' },
  sectionLabel: { fontSize: 11, color: '#999', fontWeight: '500',
    marginBottom: 6, marginTop: 8 },
  card: { backgroundColor: '#f8f8f8', borderRadius: 10,
    padding: 12, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 6, borderBottomWidth: 0.5, borderColor: '#eee' },
  itemNome: { fontSize: 13, color: '#444' },
  chips: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  chip: { borderWidth: 1, borderColor: '#ddd', borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 8 },
  chipActive: { backgroundColor: '#185FA5', borderColor: '#185FA5' },
  chipText: { fontSize: 13, color: '#555' },
  chipTextActive: { fontSize: 13, color: '#fff', fontWeight: '500' },
  totalCard: { flexDirection: 'row', justifyContent: 'space-between',
    backgroundColor: '#f8f8f8', borderRadius: 10,
    padding: 14, marginBottom: 16 },
  totalLabel: { fontSize: 15, fontWeight: '500' },
  totalVal: { fontSize: 15, fontWeight: '500', color: '#185FA5' },
  btn: { backgroundColor: '#185FA5', borderRadius: 10,
    padding: 14, alignItems: 'center', marginBottom: 30 },
  btnText: { color: '#fff', fontSize: 14, fontWeight: '500' },
});