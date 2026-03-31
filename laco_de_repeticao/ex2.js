//2. Verificar se a nota está entre 0 e 10

function verificarNota(nota) {
  let resul = "Valor inválido. Digite uma nota entre 0 e 10.";

  if (nota >= 0 && nota <= 10) {
    resul = `Nota válida: ${nota}`;
  }

  return resul;
}

export { verificarNota };
