//1. Crie variáveis que armazenem o valor do saldo, de depósito e de um saque de uma conta bancária,
// depois realize operações de adição e subtração entre eles utilizando uma variável chamada operacao,
// considerando a função de cada variável criada anteriormente. Exiba os resultados finais no console.

const Saldo = 1900;
const Deposito = 150;
const Saque = 400;

const ValorDisponivel = Saldo + Deposito - Saque;
export { ValorDisponivel };
