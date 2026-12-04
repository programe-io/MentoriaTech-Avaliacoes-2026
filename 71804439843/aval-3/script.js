function calcularIMC() {

    // Captura os valores dos campos
    let peso = parseFloat(
        document.getElementById("peso").value
    );

    let altura = parseFloat(
        document.getElementById("altura").value
    );

    let resultado = document.getElementById("resultado");

    // Validação dos dados
    if (
        isNaN(peso) ||
        isNaN(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        resultado.className = "erro";
        resultado.innerHTML =
            "Por favor, informe valores válidos!";
        return;
    }

    // Fórmula do IMC
    let imc = peso / (altura * altura);

    // Classificação do IMC
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    }
    else if (imc < 25) {
        classificacao = "Peso normal";
    }
    else if (imc < 30) {
        classificacao = "Sobrepeso";
    }
    else if (imc < 35) {
        classificacao = "Obesidade grau I";
    }
    else if (imc < 40) {
        classificacao = "Obesidade grau II";
    }
    else {
        classificacao = "Obesidade grau III";
    }

    // Exibição do resultado
    resultado.className = "";

    resultado.innerHTML =
        "Seu IMC é: " + imc.toFixed(2) +
        "<br>Classificação: " + classificacao;
}
