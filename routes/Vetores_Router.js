import express from "express";

const router_Vetores = express();

import { buscarFruta } from "../vetores/ex1.js";
import { somaTotal } from "../vetores/ex2.js";

router_Vetores.get("/buscarfruta/:nome", (req, res) => {
    const fruta = req.params.nome;
    const resultado = buscarFruta(fruta);
    res.send(resultado);
});
  
router_Vetores.get("/somatotal", (req, res) => {
    const resultado = somaTotal();
    res.send(`A soma total dos números é: ${resultado}`);
});

export { router_Vetores };