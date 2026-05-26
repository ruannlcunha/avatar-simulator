
export function calcularPorcentagem(valor, valorMaximo) {
  if (valorMaximo === 0) {
    return 0; 
  }
  
  return (valor / valorMaximo) * 100;
}