import express from "express";

const router_Switch = express();

import { calcularPontos } from "../switch/ex1.js";

router_Switch.get("/pontos/:resultado", (req, res) => {
    const resultado = req.params.resultado;
    const pontos = calcularPontos(resultado);
    res.send(pontos);
});



export { router_Switch };