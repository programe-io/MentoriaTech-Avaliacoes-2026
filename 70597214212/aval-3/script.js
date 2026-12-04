
function calcularIMC() {
    let nome = prompt("Digite o nome do paciente:");
    let peso = parseFloat(prompt("Digite o peso em kg:"));
    let altura = parseFloat(prompt("Digite a altura em metros:"));

    if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert("Por favor, informe dados válidos!");
        return;
    }

    let imc = peso / (altura * altura);

    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso adequado";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    alert(
        "Paciente: " + nome +
        "\nPeso: " + peso + " kg" +
        "\nAltura: " + altura + " m" +
        "\nIMC: " + imc.toFixed(2) +
        "\nClassificação: " + classificacao
    );
}

calcularIMC();
