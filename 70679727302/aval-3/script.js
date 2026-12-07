
let nome = prompt("Digite o nome do paciente:");
let peso = parseFloat(prompt("Digite o peso (kg):"));
let altura = parseFloat(prompt("Digite a altura (m):"));

// Cálculo do IMC
let imc = peso / (altura * altura);

// Exibição dos resultados
alert(
    "RESULTADO DO PACIENTE\n" +
    "Nome: " + nome + "\n" +
    "Peso: " + peso + " kg\n" +
    "Altura: " + altura + " m\n" +
    "IMC: " + imc.toFixed(2)
);

// Classificação do IMC
if (imc < 18.5) {
    alert("Classificação: Abaixo do peso");
} else if (imc < 25) {
    alert("Classificação: Peso adequado");
} else if (imc < 30) {
    alert("Classificação: Sobrepeso");
} else if (imc < 35) {
    alert("Classificação: Obesidade grau I");
} else if (imc < 40) {
    alert("Classificação: Obesidade grau II");
} else {
    alert("Classificação: Obesidade grau III");
}
