//1. Controle de Acesso
//Uma empresa só permite a entrada de funcionários que tenham 18 anos ou mais.Crie uma variável chamada idade e:
//Mostre "Acesso permitido" se a idade for maior ou igual a 18.Caso contrário, mostre "Acesso negado".

function verificarAcesso(idade) {
  let resul;

  if (idade >= 18) {
    resul = "Acesso permitido";
  } else {
    resul = "Acesso negado";
  }

  return resul;
}

export { verificarAcesso };
