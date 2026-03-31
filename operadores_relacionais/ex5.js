//5. Verificação de Login
//Um sistema simples possui:
//let usuarioCorreto = "admin";
//let senhaCorreta = "1234";
//Crie duas variáveis:
//usuarioDigitado
//senhaDigitada
//O sistema deve:
//Mostrar "Login realizado com sucesso" se usuário e senha forem iguais aos corretos.
//Caso contrário, mostrar "Usuário ou senha incorretos".
//(Use apenas == e !=)

function verificarLogin(usuarioDigitado, senhaDigitada) {
  let usuarioCorreto = "admin";
  let senhaCorreta = "1234";

  let resul;

  if (usuarioDigitado == usuarioCorreto && senhaDigitada == senhaCorreta) {
    resul = "Login realizado com sucesso";
  } else {
    resul = "Usuário ou senha incorretos";
  }

  return resul;
}

export { verificarLogin };
