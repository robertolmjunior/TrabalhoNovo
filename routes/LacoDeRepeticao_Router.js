import express from "express";

const router_LacoDeRepeticao = express();

import { somaPares } from "../laco_de_repeticao/ex1.js";
import { verificarNota } from "../laco_de_repeticao/ex2.js";
import { contadorPares } from "../laco_de_repeticao/ex3.js";
import { quadradoNumeros } from "../laco_de_repeticao/ex4.js";
import { listarFrutas } from "../laco_de_repeticao/ex5.js";

router_LacoDeRepeticao.get("/pares", (req, res) => {
    const resultado = somaPares();
    res.send(`A soma dos números pares entre 1 e 20 é: ${resultado}`);
});
  
router_LacoDeRepeticao.get("/nota/:nota", (req, res) => {
    const nota = Number(req.params.nota);

    const resultado = verificarNota(nota);

    res.send(resultado);
});
  
router_LacoDeRepeticao.get("/contarpares", (req, res) => {
    const inicio = Number(req.query.inicio) || 1;
    const fim = Number(req.query.fim) || 20;

    let numeros = [];
    for (let i = inicio; i <= fim; i++) {
        if (i % 2 === 0) numeros.push(i);
    }

    res.send(`Números pares entre ${inicio} e ${fim}: ${numeros}`);
});
  
router_LacoDeRepeticao.post("/quadrado", (req, res) => {
    const numeros = req.body.numeros;

    if (!Array.isArray(numeros)) {
        return res.send("Envie um array de números no body.");
    }

    const numerosAoQuadrado = numeros.map(numero => numero * numero);

    res.send(`Números ao quadrado: ${numerosAoQuadrado}`);
});
  
router_LacoDeRepeticao.get("/frutas", (req, res) => {
    const resultado = listarFrutas();
    res.send(resultado);
});


export { router_LacoDeRepeticao };