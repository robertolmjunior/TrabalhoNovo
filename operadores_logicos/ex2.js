//2. Desconto na Loja (OR ||)
//Um cliente ganha desconto se for VIP ou se comprar mais de R$ 100.

function verificarDesconto(VIP, valorCompra) {
  let resul;

  if (VIP === "true" || valorCompra > 100) {
    resul = "Desconto aplicado!";
  } else {
    resul = "Desconto não aplicado.";
  }

  return resul;
}

export { verificarDesconto };
