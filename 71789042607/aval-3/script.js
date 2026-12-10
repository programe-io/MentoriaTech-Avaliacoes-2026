
const form = document.getElementById("formIMC");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados do paciente
    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validar informações
    if (nome.length < 2) {
        alert("Digite um nome válido!");
        return;
    }

    if (!Number.isFinite(peso) || peso <= 0) {
        alert("Digite um peso válido!");
        return;
    }

    if (!Number.isFinite(altura) || altura <= 0) {
        alert("Digite uma altura válida!");
        return;
    }

    // Calcular IMC
    const imc = peso / (altura * altura);

    // Classificar resultado para adultos
    let classificacao = "";
    let informacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        informacao = "O resultado está abaixo da faixa de referência para adultos.";
    }
    else if (imc < 25) {
        classificacao = "Faixa de peso adequada";
        informacao = "O resultado está dentro da faixa de referência para adultos.";
    }
    else if (imc < 30) {
        classificacao = "Sobrepeso";
        informacao = "O resultado está acima da faixa de referência para adultos.";
    }
    else if (imc < 35) {
        classificacao = "Obesidade grau I";
        informacao = "O resultado merece avaliação de um profissional de saúde.";
    }
    else if (imc < 40) {
        classificacao = "Obesidade grau II";
        informacao = "Recomenda-se avaliação individualizada de um profissional de saúde.";
    }
    else {
        classificacao = "Obesidade grau III";
        informacao = "Recomenda-se avaliação individualizada de um profissional de saúde.";
    }

    // Exibir resultado
    document.getElementById("resultadoNome").textContent = nome;

    document.getElementById("valorIMC").textContent =
        imc.toFixed(2);

    document.getElementById("classificacao").textContent =
        classificacao;

    document.getElementById("informacao").textContent =
        informacao;

    document.getElementById("resultado").hidden = false;

});
