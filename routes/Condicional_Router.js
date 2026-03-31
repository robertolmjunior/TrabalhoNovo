import express from "express";

const router_condicional = express();

import { saudacao } from "../estrutura_condicional_if/ex1.js";
import { verificarVogal } from "../estrutura_condicional_if/ex2.js";
import { verificarSenha } from "../estrutura_condicional_if/ex3.js";
import { verificarCidade } from "../estrutura_condicional_if/ex4.js";

router_condicional.get("/saudacao", (req, res) => {
    res.send(`Hora: ${saudacao}`);
});
  
router_condicional.get("/vogal/:letra", (req, res) => {
    const letra = req.params.letra;
    const resultado = verificarVogal(letra);
    res.send(`Resultado: ${resultado}`);
});
                        //?senha=1234//
router_condicional.get("/senha", (req, res) => {
    const senha = req.query.senha;
    const resultado = verificarSenha(senha);

    res.send(resultado);
});
  
router_condicional.post("/cidade", (req, res) => {
    const populacao = Number(req.body.populacao);

    const resultado = verificarCidade(populacao);

    res.send(resultado);
});

export { router_condicional };