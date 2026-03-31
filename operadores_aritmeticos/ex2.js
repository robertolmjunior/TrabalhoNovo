//2. Mega sena
//ele ganhou o prêmio porém teve um problema
//Fernando ganhou na mega sena e o prêmio foi de 50k mas ele bateu o camaro e ficou 49k para arrrumar quanto sobrou ?
//qual foi o prejuizo dele ?

function calcularPremio() {
  let premio = 50000;
  let custo = 49000;

  let restante = premio - custo;

  return restante;
}

export { calcularPremio };
