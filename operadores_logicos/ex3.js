//3. Inversão de Estado (NOT !)
//Verifique se uma lâmpada está apagada e a ligue.

function verificarLampada(lampada) {
  let resul;

  if (!lampada) {
    resul = "A lâmpada está apagada. Ligando a lâmpada...";
  } else {
    resul = "A lâmpada já está ligada.";
  }

  return resul;
}

export { verificarLampada };
