const nome = prompt("Digite o nome do paciente:");
const peso = parseFloat(prompt("Digite o peso (kg):"));
const altura = parseFloat(prompt("Digite a altura (m):"));

const imc = peso / (altura * altura);
let classificacao = "";

if (imc < 18.5) {
  classificacao = "Baixo peso";
} else if (imc < 25) {
  classificacao = "Peso normal";
} else if (imc < 30) {
  classificacao = "Sobrepeso";
} else {
  classificacao = "Obesidade";
}

alert(
  `Paciente: ${nome}\n` +
  `IMC: ${imc.toFixed(2)}\n` +
  `Classificação: ${classificacao}`
);

