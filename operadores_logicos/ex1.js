//1. Verificação de Idade (AND &&)
//Crie um programa que verifique se uma pessoa pode entrar em uma festa.
// Ela precisa ter mais de 18 anos e possuir ingresso.

function verificarEntrada(idade, ingresso) {
  let resul;

  if (idade > 18 && ingresso === "true") {
    resul = "Bem-vindo à festa!";
  } else {
    resul = "Desculpe, você não pode entrar na festa.";
  }

  return resul;
}

export { verificarEntrada };
