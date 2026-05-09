export function classificar(valor, min, max, tolerancia = 0.10) {
  if (valor >= min && valor <= max) return 'aprovado';
  const range = max - min;
  const desvio = Math.min(
    Math.abs(valor - min),
    Math.abs(valor - max)
  );
  if (desvio / (range || 1) <= tolerancia) return 'atencao';
  return 'reprovado';
}

export function corResultado(resultado) {
  if (resultado === 'aprovado') return '#EAF3DE';
  if (resultado === 'atencao')  return '#FAEEDA';
  return '#FCEBEB';
}

export function corTexto(resultado) {
  if (resultado === 'aprovado') return '#3B6D11';
  if (resultado === 'atencao')  return '#854F0B';
  return '#A32D2D';
}