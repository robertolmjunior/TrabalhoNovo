//3.Escreva	 um	 programa	 que	 verifique	 a	 validade	 de	 uma	 senha	 fornecida
//pelo	 usuário.	 A	 senha	 válida	 é	 o	 número	 1234.	Devem	 ser	impressas	 as
//seguintes	mensagens:
//ACESSO	PERMITIDO	caso	a	senha	seja	válida.
//ACESSO	NEGADO	caso	a	senha	seja	inválida.
// if básico

function verificarSenha(senha) {
  let resul = "ACESSO NEGADO";

  if (senha == 1234) {
    resul = "ACESSO PERMITIDO 🤩";
  }

  return resul;
}

export { verificarSenha };
