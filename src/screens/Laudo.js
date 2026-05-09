import React from 'react';
import { View, Text, ScrollView,
  TouchableOpacity, StyleSheet } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { corResultado, corTexto } from '../utils/angulos';

export default function Laudo({ route, navigation }) {
  const { veiculo, valores, campos, resultados } = route.params;
  const numero = 'LAU-' + Date.now().toString().slice(-6);
  const data = new Date().toLocaleDateString('pt-BR');

  async function gerarPDF() {
    const linhas = campos.map((c, i) => `
      <tr>
        <td>${c.label}</td>
        <td>${c.min} a ${c.max}</td>
        <td>${valores[i]}</td>
        <td style="color:${corTexto(resultados[i])}">
          ${resultados[i]}
        </td>
      </tr>
    `).join('');

    const html = `
      <h2>Laudo de Alinhamento ${numero}</h2>
      <p>Veículo: ${veiculo.marca} ${veiculo.modelo} ${veiculo.ano}</p>
      <p>Data: ${data}</p>
      <table border="1" cellpadding="6" width="100%">
        <tr>
          <th>Ângulo</th><th>Referência</th>
          <th>Medido</th><th>Resultado</th>
        </tr>
        ${linhas}
      </table>
    `;

    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  }

  return (
    <ScrollView style={s.container}>
      <View style={s.header}>
        <Text style={s.num}>Laudo {numero}</Text>
        <Text style={s.data}>{data}</Text>
      </View>

      <View style={s.vcard}>
        <Text style={s.vcardTitle}>
          {veiculo.marca} {veiculo.modelo} {veiculo.ano}
        </Text>
      </View>

      {campos.map((c, i) => (
        <View key={i} style={s.row}>
          <Text style={s.label}>{c.label}</Text>
          <View style={[s.badge,
            {backgroundColor: corResultado(resultados[i])}]}>
            <Text style={{color: corTexto(resultados[i]),
              fontSize: 11, fontWeight:'500'}}>
              {resultados[i]}
            </Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={s.btnPDF} onPress={gerarPDF}>
        <Text style={s.btnPDFText}>📄 Exportar PDF</Text>
      </TouchableOpacity>

      <TouchableOpacity style={s.btn}
        onPress={() => navigation.navigate('Checkout',
          { veiculo })}>
        <Text style={s.btnText}>Ir para checkout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between',
    marginBottom: 12 },
  num: { fontSize: 15, fontWeight: '500' },
  data: { fontSize: 13, color: '#888' },
  vcard: { backgroundColor: '#E6F1FB', borderRadius: 10,
    padding: 12, marginBottom: 14 },
  vcardTitle: { fontSize: 14, fontWeight: '500', color: '#0C447C' },
  row: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: 8,
    borderBottomWidth: 0.5, borderColor: '#eee' },
  label: { fontSize: 13, color: '#555' },
  badge: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  btnPDF: { backgroundColor: '#fff', borderWidth: 1,
    borderColor: '#185FA5', borderRadius: 10,
    padding: 14, alignItems: 'center', marginTop: 16 },
  btnPDFText: { color: '#185FA5', fontSize: 14, fontWeight: '500' },
  btn: { backgroundColor: '#185FA5', borderRadius: 10,
    padding: 14, alignItems: 'center', marginTop: 8,
    marginBottom: 30 },
  btnText: { color: '#fff', fontSize: 14, fontWeight: '500' },
});
