import express from "express";

const router_variaveis = express();

import { ValorDisponivel } from "../declaracoes_variaveis/ex1.js";
import { verificarParOuImpar } from "../declaracoes_variaveis/ex2.js";
import { carro } from "../declaracoes_variaveis/ex3.js";

router_variaveis.get("/saldo/:saldo/:deposito/:saque", (req, res) => {
  const saldo = Number(req.params.saldo);
  const deposito = Number(req.params.deposito);
  const saque = Number(req.params.saque);

  const valorDisponivel = saldo + deposito - saque;

  res.send(`Valor disponível na conta: ${valorDisponivel}`);
});

  
router_variaveis.get("/parouimpar", (req, res) => {
  const numero = Number(req.query.numero);

  if (isNaN(numero)) {
      return res.send("Por favor, informe um número válido.");
  }

  const resultado = verificarParOuImpar(numero);

  res.send(`O número ${numero} é ${resultado}.`);
});

router_variaveis.post("/carro", (req, res) => {
  let carro = req.body.carro;

  const valorInicial = carro;

  carro = "Fusca";

  res.send(`Valor inicial: ${valorInicial} | Novo valor: ${carro}`);
});

export { router_variaveis };