
// Receber os dados do paciente
let nome = prompt("Digite o nome do paciente:");
let peso = parseFloat(prompt("Digite o peso em KG:"));
let altura = parseFloat(prompt("Digite a altura em metros:"));

// Validar os dados
if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    alert("Erro! Informe dados válidos.");
} else {

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Classificar o IMC
    let classificacao;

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
        "DADOS DO PACIENTE\n\n" +
        "Nome: " + nome +
        "\nPeso: " + peso + " kg" +
        "\nAltura: " + altura + " m" +
        "\nIMC: " + imc.toFixed(2) +
        "\nClassificação: " + classificacao
    );

    console.log("Nome:", nome);
    console.log("Peso:", peso, "kg");
    console.log("Altura:", altura, "m");
    console.log("IMC:", imc.toFixed(2));
    console.log("Classificação:", classificacao);
}
