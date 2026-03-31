//5. executa uma função de callback para cada elemento de um array

function listarFrutas() {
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

  let lista = [];

  frutas.forEach(function (fruta, index) {
    lista.push(`${index + 1}: ${fruta} é uma fruta deliciosa`);
  });

  return lista;
}

export { listarFrutas };
