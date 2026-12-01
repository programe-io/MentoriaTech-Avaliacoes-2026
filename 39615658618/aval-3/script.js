// 1. Receber os dados
const nome = prompt("Digite o nome do paciente:");
const peso = parseFloat(prompt("Digite o peso (kg):").replace(",", "."));
const altura = parseFloat(prompt("Digite a altura (m):").replace(",", "."));

// 2. Calcular o IMC
const imc = peso / (altura ** 2);

// 3. Classificar
let classificacao = "";
if (imc < 18.5) classificacao = "Abaixo do peso";
else if (imc < 25) classificacao = "Peso normal";
else if (imc < 30) classificacao = "Sobrepeso";
else if (imc < 35) classificacao = "Obesidade Grau I";
else if (imc < 40) classificacao = "Obesidade Grau II";
else classificacao = "Obesidade Grau III";

// 4. Exibir informações
alert(`Paciente: ${nome}\nIMC: ${imc.toFixed(2)}\nClassificação: ${classificacao}`);
