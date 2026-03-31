import express from "express";

const router_Produtos = express();

import { produtos } from "../produtos/ex1.js";

router_Produtos.get("/produtos", (req, res) => {
  res.json(produtos);
});
                     ///produtos/2
router_Produtos.get("/produtos/:indice", (req, res) => {
  const indice = Number(req.params.indice);

  if (isNaN(indice) || indice < 0 || indice >= produtos.length) {
      return res.send("Informe um índice válido do produto.");
  }

  res.send(produtos[indice]);
});

router_Produtos.get("/produtos", (req, res) => {
  const { nome, marca } = req.query;

  let resultado = produtos;

  if (nome) {
      resultado = resultado.filter(p => p.nome.toLowerCase() === nome.toLowerCase());
  }

  if (marca) {
      resultado = resultado.filter(p => p.marca.toLowerCase() === marca.toLowerCase());
  }

  if (resultado.length === 0) {
      return res.send("Nenhum produto encontrado com os critérios informados.");
  }

  res.send(resultado);
});

router_Produtos.post("/produtos/preco", (req, res) => {
  const precoMaximo = Number(req.body.precoMaximo);

  if (isNaN(precoMaximo)) {
      return res.send("Informe um preço máximo válido no body.");
  }

  const resultado = produtos.filter(p => p.preco <= precoMaximo);

  if (resultado.length === 0) {
      return res.send("Nenhum produto encontrado até esse preço.");
  }

  res.send(resultado);
});

export { router_Produtos };