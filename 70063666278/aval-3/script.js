
// Projeto Prático: Controle de IMC

// Receber dados do paciente
let nome = prompt("Digite o nome do paciente:");
let peso = parseFloat(prompt("Digite o peso em kg:"));
let altura = parseFloat(prompt("Digite a altura em metros:"));

// Validar os dados
if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    alert("Por favor, informe dados válidos!");
} else {

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Classificar o IMC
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

    // Exibir resultado
    alert(
        "===== RESULTADO DO PACIENTE =====\n" +
        "Nome: " + nome + "\n" +
        "Peso: " + peso + " kg\n" +
        "Altura: " + altura + " m\n" +
        "IMC: " + imc.toFixed(2) + "\n" +
        "Classificação: " + classificacao
    );
}
