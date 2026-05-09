import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView,
  TouchableOpacity, StyleSheet } from 'react-native';
import { classificar, corResultado, corTexto }
  from '../utils/angulos';

export default function Medicao({ route, navigation }) {
  const { veiculo } = route.params;
  const a = veiculo.angulos_spec[0];

  const campos = [
    { label: 'Cáster Esq.', min: a.caster_min, max: a.caster_max },
    { label: 'Cáster Dir.', min: a.caster_min, max: a.caster_max },
    { label: 'Câmber Esq.', min: a.camber_f_min, max: a.camber_f_max },
    { label: 'Câmber Dir.', min: a.camber_f_min, max: a.camber_f_max },
    { label: 'Convergência Diant.', min: a.conv_f_min, max: a.conv_f_max },
    { label: 'Câmber Tras. Esq.', min: a.camber_t_min, max: a.camber_t_max },
    { label: 'Câmber Tras. Dir.', min: a.camber_t_min, max: a.camber_t_max },
    { label: 'Convergência Tras.', min: a.conv_t_min, max: a.conv_t_max },
  ];

  const [valores, setValores] = useState(campos.map(() => ''));

  function atualizar(idx, texto) {
    const novo = [...valores];
    novo[idx] = texto;
    setValores(novo);
  }

  const resultados = campos.map((c, i) => {
    const val = parseFloat(valores[i]);
    if (isNaN(val)) return null;
    return classificar(val, c.min, c.max);
  });

  const preenchidos = resultados.filter(r => r !== null).length;
  const reprovados  = resultados.filter(r => r === 'reprovado').length;
  const aprovados   = resultados.filter(r => r === 'aprovado').length;
  const atencao     = resultados.filter(r => r === 'atencao').length;
  const podeLaudo   = preenchidos === 8 && reprovados === 0;

  return (
    <ScrollView style={s.container}>
      <View style={s.vcard}>
        <Text style={s.vcardTitle}>
          {veiculo.marca} {veiculo.modelo} {veiculo.ano}
        </Text>
        <Text style={s.vcardSub}>{veiculo.tipo}</Text>
      </View>

      {campos.map((c, i) => (
        <View key={i} style={s.row}>
          <Text style={s.label}>{c.label}</Text>
          <Text style={s.ref}>{c.min} a {c.max}</Text>
          <TextInput
            style={[s.input, resultados[i] && {
              backgroundColor: corResultado(resultados[i]),
              color: corTexto(resultados[i]),
            }]}
            keyboardType="numeric"
            placeholder="°"
            value={valores[i]}
            onChangeText={t => atualizar(i, t)}
          />
        </View>
      ))}

      <View style={s.summary}>
        <Text style={[s.badge, {backgroundColor:'#EAF3DE',color:'#3B6D11'}]}>
          ✓ {aprovados} aprovados
        </Text>
        <Text style={[s.badge, {backgroundColor:'#FAEEDA',color:'#854F0B'}]}>
          ⚠ {atencao} atenção
        </Text>
        <Text style={[s.badge, {backgroundColor:'#FCEBEB',color:'#A32D2D'}]}>
          ✗ {reprovados} reprovados
        </Text>
      </View>

      <TouchableOpacity
        style={[s.btn, !podeLaudo && s.btnDisabled]}
        disabled={!podeLaudo}
        onPress={() => navigation.navigate('Laudo', {
          veiculo, valores, campos, resultados
        })}
      >
        <Text style={s.btnText}>Gerar laudo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  vcard: { backgroundColor: '#E6F1FB', borderRadius: 10,
    padding: 12, marginBottom: 14 },
  vcardTitle: { fontSize: 14, fontWeight: '500', color: '#0C447C' },
  vcardSub: { fontSize: 12, color: '#185FA5' },
  row: { flexDirection: 'row', alignItems: 'center',
    marginBottom: 8, gap: 6 },
  label: { flex: 1, fontSize: 12, color: '#555' },
  ref: { fontSize: 10, color: '#999', width: 80, textAlign: 'center' },
  input: { width: 70, borderWidth: 1, borderColor: '#ddd',
    borderRadius: 6, padding: 6, textAlign: 'center', fontSize: 12 },
  summary: { flexDirection: 'row', gap: 6, marginVertical: 12,
    flexWrap: 'wrap' },
  badge: { borderRadius: 20, paddingHorizontal: 10,
    paddingVertical: 4, fontSize: 11, fontWeight: '500' },
  btn: { backgroundColor: '#185FA5', borderRadius: 10,
    padding: 14, alignItems: 'center', marginBottom: 30 },
  btnDisabled: { opacity: 0.4 },
  btnText: { color: '#fff', fontSize: 14, fontWeight: '500' },
});