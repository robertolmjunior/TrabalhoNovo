//3. criar um contador que exibe números pares entre 1 e 20.

function contadorPares() {
  let numeros = [];

  for (let i = 0; i <= 20; i++) {
    if (i % 2 === 0) {
      numeros.push(i);
    }
  }

  return numeros;
}

export { contadorPares };
