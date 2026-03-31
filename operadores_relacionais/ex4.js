//4. Sistema de Notas Escolar
//Uma escola possui as seguintes regras:
//Nota maior ou igual a 7 → "Aprovado"
//Nota maior ou igual a 5 e menor que 7 → "Recuperação"
//Nota menor que 5 → "Reprovado"
//Crie uma variável nota e implemente esse sistema.

function verificarNotaEscolar(nota) {
  let resul;

  if (nota >= 7) {
    resul = "Aprovado";
  } else if (nota >= 5 && nota < 7) {
    resul = "Recuperação";
  } else {
    resul = "Reprovado";
  }

  return resul;
}

export { verificarNotaEscolar };
