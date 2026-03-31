import express from "express";

const router_OperadoresRelacionais = express();

import { verificarAcesso } from "../operadores_relacionais/ex1.js";
import { compararProdutos } from "../operadores_relacionais/ex2.js";
import { classificarTemperatura } from "../operadores_relacionais/ex3.js";
import { verificarNotaEscolar } from "../operadores_relacionais/ex4.js";
import { verificarLogin } from "../operadores_relacionais/ex5.js";
import { verificarUsuario } from "../operadores_relacionais/ex6.js";

router_OperadoresRelacionais.get("/acesso/:idade", (req, res) => {
    const idade = Number(req.params.idade);
    const resultado = verificarAcesso(idade);
    res.send(resultado);
});
  
router_OperadoresRelacionais.get("/produtos/:p1/:p2", (req, res) => {
    const p1 = Number(req.params.p1);
    const p2 = Number(req.params.p2);

    if (isNaN(p1) || isNaN(p2)) {
        return res.send("Informe preços válidos para os dois produtos.");
    }

    const resultado = compararProdutos(p1, p2);
    res.send(resultado);
});
                               ///temperatura?valor=1
router_OperadoresRelacionais.get("/temperatura", (req, res) => {
    const temp = Number(req.query.valor);

    if (isNaN(temp)) {
        return res.send("Informe uma temperatura válida na query.");
    }

    const resultado = classificarTemperatura(temp);
    res.send(resultado);
});
  
  
router_OperadoresRelacionais.post("/notaescolar", (req, res) => {
    const nota = Number(req.body.nota);

    if (isNaN(nota)) {
        return res.send("Informe uma nota válida no body.");
    }

    const resultado = verificarNotaEscolar(nota);
    res.send(resultado);
});
  
router_OperadoresRelacionais.get("/login/:usuario/:senha", (req, res) => {
    const usuario = req.params.usuario;
    const senha = req.params.senha;
    const resultado = verificarLogin(usuario, senha);
    res.send(resultado);
});
  
router_OperadoresRelacionais.get("/usuario/:nome", (req, res) => {
    const nome = req.params.nome;
    const resultado = verificarUsuario(nome);
    res.send(resultado);
});

export { router_OperadoresRelacionais };