//4. Crie um programa para verificar se uma cidade é grnade ou pequena.
// Considere que cidades com mais de 100.000 habitantes são grandes, e as demais são pequenas.
// if composto

function verificarCidade(populacao) {
  let resul = "São Paulo é uma cidade pequena";

  if (populacao > 100000) {
    resul = "São Paulo é uma cidade grande";
  }

  return resul;
}

export { verificarCidade };
