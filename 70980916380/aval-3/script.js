
// Capturar os elementos do HTML
const formulario = document.getElementById("formIMC");

const resultado = document.getElementById("resultado");

const botaoNovo = document.getElementById("btnNovoCalculo");

// Função para calcular o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Identificar a classificação do IMC em adultos
function classificarIMC(imc) {

    if (imc < 18.5) {
        return {
            classificacao: "Abaixo do peso",
            mensagem: "O resultado está abaixo da faixa de referência para adultos. É importante considerar uma avaliação individual."
        };
    }

    if (imc < 25) {
        return {
            classificacao: "Peso normal",
            mensagem: "O resultado está dentro da faixa de referência de IMC para adultos."
        };
    }

    if (imc < 30) {
        return {
            classificacao: "Sobrepeso",
            mensagem: "O resultado está na faixa de sobrepeso segundo a classificação de IMC para adultos."
        };
    }

    if (imc < 35) {
        return {
            classificacao: "Obesidade grau I",
            mensagem: "O resultado está na faixa de obesidade grau I segundo a classificação de IMC para adultos."
        };
    }

    if (imc < 40) {
        return {
            classificacao: "Obesidade grau II",
            mensagem: "O resultado está na faixa de obesidade grau II segundo a classificação de IMC para adultos."
        };
    }

    return {
        classificacao: "Obesidade grau III",
        mensagem: "O resultado está na faixa de obesidade grau III segundo a classificação de IMC para adultos."
    };
}

// Receber os dados e realizar o cálculo
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber informações
    const nome = document.getElementById("nome").value.trim();

    const peso = Number(document.getElementById("peso").value);

    const altura = Number(document.getElementById("altura").value);

    // Validar nome
    if (nome.length < 2) {
        alert("Informe um nome válido!");
        return;
    }

    // Validar peso
    if (!Number.isFinite(peso) || peso <= 0) {
        alert("Informe um peso válido!");
        return;
    }

    // Validar altura
    if (!Number.isFinite(altura) || altura <= 0) {
        alert("Informe uma altura válida!");
        return;
    }

    // Calcular IMC
    const imc = calcularIMC(peso, altura);

    // Obter classificação
    const informacao = classificarIMC(imc);

    // Exibir nome
    document.getElementById("nomeResultado").textContent =
        nome;

    // Exibir resultado do IMC
    document.getElementById("valorIMC").textContent =
        imc.toFixed(2).replace(".", ",");

    // Exibir classificação
    document.getElementById("classificacao").textContent =
        informacao.classificacao;

    // Exibir informações
    document.getElementById("mensagemResultado").textContent =
        informacao.mensagem;

    // Exibir peso e altura
    document.getElementById("pesoResultado").textContent =
        peso.toFixed(1).replace(".", ",") + " kg";

    document.getElementById("alturaResultado").textContent =
        altura.toFixed(2).replace(".", ",") + " m";

    // Mostrar resultado
    resultado.hidden = false;

    // Levar a tela até o resultado
    resultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

// Limpar formulário para novo cálculo
botaoNovo.addEventListener("click", function() {

    formulario.reset();

    resultado.hidden = true;

    document.getElementById("nome").focus();

});
