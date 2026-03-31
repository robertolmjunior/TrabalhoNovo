import express from "express";

const router_OperadoresLogicos = express();

import { verificarEntrada } from "../operadores_logicos/ex1.js";
import { verificarDesconto } from "../operadores_logicos/ex2.js";
import { verificarLampada } from "../operadores_logicos/ex3.js";

router_OperadoresLogicos.get("/festa/:idade", (req, res) => {
    const idade = Number(req.params.idade);

    if (isNaN(idade)) {
        return res.send("Informe uma idade válida.");
    }

    let resultado;
    if (idade >= 18) {
        resultado = "Bem-vindo à festa!";
    } else {
        resultado = "Desculpe, você não pode entrar na festa.";
    }

    res.send(resultado);
});

                     //http://localhost:3000/desconto?vip=false&valor=155//
router_OperadoresLogicos.get("/desconto", (req, res) => {
    const VIP = req.query.vip;
    const valorCompra = Number(req.query.valor);

    if (!VIP || isNaN(valorCompra)) {
        return res.send("Informe VIP (true/false) e valor da compra válido na query.");
    }

    const resultado = verificarDesconto(VIP, valorCompra);
    res.send(resultado);
});
  
router_OperadoresLogicos.post("/lampada", (req, res) => {
    const lampada = req.body.lampada;

    if (typeof lampada !== "boolean") {
        return res.send("Informe o estado da lâmpada (true/false) no body.");
    }

    const resultado = verificarLampada(lampada);
    res.send(resultado);
});

export { router_OperadoresLogicos };