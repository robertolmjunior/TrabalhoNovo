//4. cria um novo array aplicando uma função a cada elemento do original, sem modificá-lo

function quadradoNumeros() {
  const numeros = [1, 2, 3, 4, 5];

  const numerosAoQuadrado = numeros.map(function (numero) {
    return numero * numero;
  });

  return numerosAoQuadrado;
}

export { quadradoNumeros };
