//Escreva um código que retorne a quantidade de pontos que seu time fez de acordo com o resultado
//  do jogo. Isto é, se o seu time venceu ele recebe 3 pontos, se ele empatou ele recebe 1 ponto
// e se ele perdeu não recebe nada.

function calcularPontos(resultado) {
  let pontos;

  switch (resultado) {
    case "vitória":
      pontos = 3;
      break;
    case "empate":
      pontos = 1;
      break;
    case "derrota":
      pontos = 0;
      break;
    default:
      return "Resultado inválido";
  }

  return `Seu time fez ${pontos} ponto(s)`;
}

export { calcularPontos };
