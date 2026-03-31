//2. Comparação de Produtos
//Uma loja quer saber qual produto é mais caro.
//Crie duas variáveis:
//precoProduto1
//precoProduto2
//Mostre no console:
//"Produto 1 é mais caro"
//"Produto 2 é mais caro"
//Os dois produtos têm o mesmo preço"

function compararProdutos(preco1, preco2) {
  let resul;

  if (preco1 > preco2) {
    resul = "Produto 1 é mais caro";
  } else if (preco2 > preco1) {
    resul = "Produto 2 é mais caro";
  } else {
    resul = "Os dois produtos têm o mesmo preço";
  }

  return resul;
}

export { compararProdutos };
