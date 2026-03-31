//Sistema de Bloqueio de Usuário
//Uma plataforma possui um usuário bloqueado chamado "banido".
//Crie uma variável:
//let usuarioDigitado
//O sistema deve:
//Mostrar "Acesso permitido" se o usuário digitado for diferente de "banido"
//Mostrar "Usuário bloqueado" se for igual a "banido"

function verificarUsuario(usuarioDigitado) {
  let resul;

  if (usuarioDigitado != "banido") {
    resul = "Acesso permitido";
  } else {
    resul = "Usuário bloqueado";
  }

  return resul;
}

export { verificarUsuario };
