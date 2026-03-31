//modulo externo
import express from "express";
import { router_variaveis } from "./routes/Variaveis_Router.js";
import { router_condicional } from "./routes/Condicional_Router.js";
import { router_LacoDeRepeticao } from "./routes/LacoDeRepeticao_Router.js";
import { router_OperadoresAritmeticos } from "./routes/OperadoresAritmeticos_Router.js";
import { router_OperadoresLogicos } from "./routes/OperadoresLogicos_Router.js";
import { router_OperadoresRelacionais } from "./routes/OperadoresRelacionais_Router.js";
import { router_Produtos } from "./routes/Produtos_Routes.js";
import { router_Switch } from "./routes/Switch_Router.js";
import { router_Vetores } from "./routes/Vetores_Router.js";

const app = express();
app.use(express.json());
app.use(express.Router())
const port = 3000

//importar rota 
app.use('/', router_variaveis, router_condicional, router_LacoDeRepeticao, router_OperadoresAritmeticos, router_OperadoresLogicos, router_OperadoresRelacionais, router_Produtos, router_Switch, router_Vetores)


app.get("/teste", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`Rodando no portal ${port}`)
})