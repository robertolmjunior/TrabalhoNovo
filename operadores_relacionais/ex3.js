//3. Classificação de Temperatura
//Um sistema monitora a temperatura de uma máquina.
//Crie uma variável temperatura e classifique:
//"Temperatura baixa" se for menor que 15
//"Temperatura normal" se estiver entre 15 e 30
//"Temperatura alta" se for maior que 30

function classificarTemperatura(temperatura) {
  let resul;

  if (temperatura < 15) {
    resul = "Temperatura baixa";
  } else if (temperatura >= 15 && temperatura <= 30) {
    resul = "Temperatura normal";
  } else {
    resul = "Temperatura alta";
  }

  return resul;
}

export { classificarTemperatura };
