//1. criar um programa JavaScript que armazena uma lista (vetor/array) de nomes de frutas
// e permite ao usuário buscar se uma fruta específica existe na lista.

const frutas = [
  "maçã",
  "banana",
  "laranja",
  "uva",
  "abacaxi",
  "manga",
  "pera",
  "melancia",
  "kiwi",
  "morango",
];

function buscarFruta(fruta) {
  if (frutas.includes(fruta.toLowerCase())) {
    return `${fruta} está na lista de frutas.`;
  } else {
    return `${fruta} não está na lista de frutas.`;
  }
}

export { buscarFruta };
