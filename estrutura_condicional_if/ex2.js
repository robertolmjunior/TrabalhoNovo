//2. Faça um script que verifique se uma letra digitada num campo de input é vogal.
// if simples

function verificarVogal(letra) {
  let resul = "não é vogal";

  if (
    letra === "a" ||
    letra === "e" ||
    letra === "i" ||
    letra === "o" ||
    letra === "u"
  ) {
    resul = "vogal";
  }

  return resul;
}

export { verificarVogal };
