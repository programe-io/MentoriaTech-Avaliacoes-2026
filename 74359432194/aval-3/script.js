
// Receber os dados do paciente
let nome = prompt("Digite o nome do paciente:");
let peso = Number(prompt("Digite o peso em kg:"));
let altura = Number(prompt("Digite a altura em metros:"));

// Calcular o IMC
let imc = peso / (altura * altura);

// Exibir informações
console.log("===== CONTROLE DE IMC =====");
console.log("Paciente: " + nome);
console.log("Peso: " + peso + " kg");
console.log("Altura: " + altura + " m");
console.log("IMC: " + imc.toFixed(2));

// Classificação do IMC (adultos)
if (imc < 18.5) {
    console.log("Classificação: Abaixo do peso");
} else if (imc < 25) {
    console.log("Classificação: Peso adequado");
} else if (imc < 30) {
    console.log("Classificação: Sobrepeso");
} else {
    console.log("Classificação: Obesidade");
}
