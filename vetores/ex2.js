//2. Crie uma função que receba um array de números e retorne a soma total deles.

const numeros = [150, 250, 350, 450, 550, 650, 750, 850, 950];

function somaTotal(array = numeros) {
  let total = 0;
  for (let i = 0; i < array.length; i++) {
    total += array[i];
  }
  return total;
}

export { somaTotal };
