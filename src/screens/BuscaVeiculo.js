import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList,
  TouchableOpacity, StyleSheet, ActivityIndicator }
  from 'react-native';
import { supabase } from '../lib/supabase';

export default function BuscaVeiculo({ navigation }) {
  const [busca, setBusca] = useState('');
  const [veiculos, setVeiculos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    buscarVeiculos();
  }, []);

  async function buscarVeiculos() {
    setCarregando(true);
    const { data, error } = await supabase
      .from('veiculo')
      .select(`*, angulos_spec(*)`);
    if (!error) setVeiculos(data);
    setCarregando(false);
  }

  const resultado = veiculos.filter(v =>
    (v.marca + ' ' + v.modelo).toLowerCase()
      .includes(busca.toLowerCase())
  );

  if (carregando) return (
    <View style={s.loading}>
      <ActivityIndicator size="large" color="#185FA5" />
      <Text style={s.loadingText}>Carregando veículos...</Text>
    </View>
  );

  return (
    <View style={s.container}>
      <TextInput
        style={s.input}
        placeholder="Buscar por marca ou modelo..."
        value={busca}
        onChangeText={setBusca}
      />
      <FlatList
        data={resultado}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={s.card}
            onPress={() => navigation.navigate('Medicao',
              { veiculo: item })}
          >
            <Text style={s.cardTitle}>
              {item.marca} {item.modelo} {item.ano}
            </Text>
            <Text style={s.cardSub}>{item.tipo}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  loading: { flex: 1, justifyContent: 'center',
    alignItems: 'center' },
  loadingText: { marginTop: 10, color: '#888', fontSize: 14 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8,
    padding: 10, marginBottom: 12, fontSize: 14 },
  card: { backgroundColor: '#f5f5f5', borderRadius: 10,
    padding: 14, marginBottom: 8 },
  cardTitle: { fontSize: 15, fontWeight: '500' },
  cardSub: { fontSize: 12, color: '#888', marginTop: 2 },
});