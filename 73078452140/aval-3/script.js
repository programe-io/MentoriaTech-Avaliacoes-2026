
let nome = prompt("Digite o nome do paciente:");
let peso = Number(prompt("Digite o peso do paciente (kg):"));
let altura = Number(prompt("Digite a altura do paciente (m):"));

// Calculando o IMC
let imc = peso / (altura * altura);

// Definindo a classificação
let classificacao;

if (imc < 18.5) {
    classificacao = "Abaixo do peso";
} else if (imc < 25) {
    classificacao = "Peso normal";
} else if (imc < 30) {
    classificacao = "Sobrepeso";
} else if (imc < 35) {
    classificacao = "Obesidade grau I";
} else if (imc < 40) {
    classificacao = "Obesidade grau II";
} else {
    classificacao = "Obesidade grau III";
}

// Exibindo os resultados
console.log("Nome do paciente: " + nome);
console.log("Peso: " + peso + " kg");
console.log("Altura: " + altura + " m");
console.log("IMC: " + imc.toFixed(2));
console.log("Classificação: " + classificacao);
