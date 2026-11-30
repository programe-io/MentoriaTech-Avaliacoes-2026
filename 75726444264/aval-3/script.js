
document.getElementById("formIMC")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (
        !nome ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Cálculo do IMC
    const imc = peso / (altura * altura);

    let classificacao = "";
    let mensagem = "";

    // Classificação para adultos
    if (imc < 18.5) {

        classificacao = "Abaixo do peso";
        mensagem = "Seu IMC está abaixo da faixa de referência para adultos.";

    } else if (imc < 25) {

        classificacao = "Peso normal";
        mensagem = "Seu IMC está dentro da faixa de referência para adultos.";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";
        mensagem = "Seu IMC está acima da faixa de referência para adultos.";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";
        mensagem = "Seu IMC indica obesidade grau I.";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";
        mensagem = "Seu IMC indica obesidade grau II.";

    } else {

        classificacao = "Obesidade grau III";
        mensagem = "Seu IMC indica obesidade grau III.";

    }

    // Exibição dos resultados
    document.getElementById("nomeResultado").textContent =
        "Paciente: " + nome;

    document.getElementById("valorIMC").textContent =
        imc.toFixed(2).replace(".", ",");

    document.getElementById("classificacao").textContent =
        classificacao;

    document.getElementById("mensagem").textContent =
        mensagem;

    document.getElementById("resultado").style.display = "block";

});
