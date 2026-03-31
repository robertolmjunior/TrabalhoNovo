//1. Se a hora for inferior a 18, crie uma saudação de "Bom dia", caso contrário, "Boa noite".
// ternário

const hora = 19; 
let saudacao;

if (hora < 12) {
  saudacao = "Bom dia";
} else if (hora < 18) {
  saudacao = "Boa tarde";
} else {
  saudacao = "Boa noite";
}

export { saudacao };
