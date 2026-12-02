const dicas = [
  "Aplique protetor solar todos os dias, mesmo em dias nublados.",
  "Evite dormir de maquiagem para não obstruir os poros da pele.",
  "Massageie o couro cabeludo ao lavar o cabelo para estimular a circulação.",
  "Hidrate os lábios antes de dormir para evitar o ressecamento.",
  "Beba pelo menos 2 litros de água por dia para manter o viço natural.",
  "Use água fria ou morna no rosto; água muito quente resseca a pele."
];

const botao = document.getElementById("btnDica");
const textoDica = document.getElementById("textoDica");

botao.addEventListener("click", () => {
  const indiceAleatorio = Math.floor(Math.random() * dicas.length);
  textoDica.textContent = dicas[indiceAleatorio];$0