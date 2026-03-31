import express from "express";

const router_OperadoresAritmeticos = express();

import { calcularBonus } from "../operadores_aritmeticos/ex1.js";
import { calcularPremio } from "../operadores_aritmeticos/ex2.js";
import { dividirPremio } from "../operadores_aritmeticos/ex3.js";
import { calcularAdiantamento } from "../operadores_aritmeticos/ex4.js";
import { calcularRaiz } from "../operadores_aritmeticos/ex5.js";
import { calcularPotencia } from "../operadores_aritmeticos/ex6.js";
import { calcularResto } from "../operadores_aritmeticos/ex7.js";

router_OperadoresAritmeticos.get("/bonus", (req, res) => {
    const resultado = calcularBonus();
    res.send(`Salário total com bônus: ${resultado}`);
});
  
router_OperadoresAritmeticos.get("/megasena/:premio/:custo", (req, res) => {
    const premio = Number(req.params.premio);
    const custo = Number(req.params.custo);

    const restante = premio - custo;

    res.send(`Depois de arrumar o carro, sobrou: ${restante} (prejuízo: ${custo - restante})`);
});
router_OperadoresAritmeticos.get("/divisaopremio", (req, res) => {
    const premio = Number(req.query.premio);
    const ganhadores = Number(req.query.ganhadores);

    if (isNaN(premio) || isNaN(ganhadores) || ganhadores <= 0) {
        return res.send("Informe um prêmio e número de ganhadores válidos.");
    }

    const divisao = premio / ganhadores;

    res.send(`Cada pessoa deve receber: ${divisao}`);
});
                      //divisaopremio?premio=2000&ganhadores=2//
router_OperadoresAritmeticos.get("/adiantamento", (req, res) => {
    const resultado = calcularAdiantamento();
    res.send(`O total adiantado de salário é: ${resultado}`);
});
  
router_OperadoresAritmeticos.post("/adiantamento", (req, res) => {
    const salario = Number(req.body.salario);
    const meses = Number(req.body.meses);

    if (isNaN(salario) || isNaN(meses)) {
        return res.send("Informe salário e meses válidos no body.");
    }

    const total = salario * meses;

    res.send(`O total adiantado de salário é: ${total}`);
});
  
router_OperadoresAritmeticos.get("/potencia", (req, res) => {
    const resultado = calcularPotencia();
    res.send(`A potência é: ${resultado}`);
});
  
router_OperadoresAritmeticos.get("/resto", (req, res) => {
    const resultado = calcularResto();
    res.send(`O resto da divisão é: ${resultado}`);
});

export { router_OperadoresAritmeticos };