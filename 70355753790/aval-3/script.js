
// Projeto Prático: Controle de IMC

// Receber os dados do paciente
let nome = prompt("Digite o nome do paciente:");
let peso = parseFloat(prompt("Digite o peso em kg:"));
let altura = parseFloat(prompt("Digite a altura em metros:"));

// Calcular o IMC
let imc = peso / (altura * altura);

// Verificar a classificação
let classificacao = "";

if (imc < 18.5) {
    classificacao = "Abaixo do peso";
} else if (imc < 25) {
    classificacao = "Peso adequado";
} else if (imc < 30) {
    classificacao = "Sobrepeso";
} else if (imc < 35) {
    classificacao = "Obesidade grau I";
} else if (imc < 40) {
    classificacao = "Obesidade grau II";
} else {
    classificacao = "Obesidade grau III";
}

// Exibir os resultados
alert(
    "CONTROLE DE IMC\n\n" +
    "Paciente: " + nome +
    "\nPeso: " + peso + " kg" +
    "\nAltura: " + altura + " m" +
    "\nIMC: " + imc.toFixed(2) +
    "\nClassificação: " + classificacao
);
