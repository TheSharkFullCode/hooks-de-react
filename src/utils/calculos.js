// Trabajo pesado PERO puro (mismo número → mismo resultado) para las demos de rendimiento
export function trabajoPesado(semilla, vueltas = 40000) {
  let total = 0;
  for (let i = 0; i < vueltas; i++) total += Math.sqrt(i + semilla);
  return total;
}

export function contarPrimos(hasta) {
  let cantidad = 0;
  for (let n = 2; n <= hasta; n++) {
    let esPrimo = true;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) {
        esPrimo = false;
        break;
      }
    }
    if (esPrimo) cantidad++;
  }
  return cantidad;
}
