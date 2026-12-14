
/* =========================
   CONTROLE DE IMC
========================= */

// Capturando os elementos HTML

const formulario = document.getElementById("imcForm");

const campoNome = document.getElementById("nome");
const campoPeso = document.getElementById("peso");
const campoAltura = document.getElementById("altura");

const resultado = document.getElementById("resultado");

const resultadoNome = document.getElementById("resultadoNome");
const valorIMC = document.getElementById("valorIMC");
const classificacaoIMC = document.getElementById("classificacaoIMC");
const mensagemIMC = document.getElementById("mensagemIMC");


// Evento de envio do formulário

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Obtendo os valores informados

    const nome = campoNome.value.trim();

    const peso = Number(campoPeso.value);

    const altura = Number(campoAltura.value);

    // Validando os dados

    if (!nome || peso <= 0 || altura <= 0 ||
        !Number.isFinite(peso) || !Number.isFinite(altura)) {

        alert("Por favor, informe todos os dados corretamente.");

        return;
    }

    // Calculando o IMC

    const imc = peso / (altura * altura);

    // Exibindo o resultado

    resultadoNome.textContent = nome;

    valorIMC.textContent = imc.toFixed(2);

    // Classificando o IMC

    let classificacao = "";
    let mensagem = "";
    let cor = "";

    if (imc < 18.5) {

        classificacao = "Abaixo do peso";

        mensagem = "O resultado indica peso abaixo da faixa de referência. Procure orientação de um profissional de saúde.";

        cor = "#2563eb";

    } else if (imc < 25) {

        classificacao = "Peso normal";

        mensagem = "Seu IMC está dentro da faixa de referência para adultos.";

        cor = "#059669";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";

        mensagem = "O resultado indica sobrepeso. Uma avaliação individual pode ajudar a orientar os cuidados com a saúde.";

        cor = "#d97706";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";

        mensagem = "O resultado está na faixa de obesidade grau I. Recomenda-se avaliação profissional.";

        cor = "#ea580c";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";

        mensagem = "O resultado está na faixa de obesidade grau II. Procure acompanhamento profissional.";

        cor = "#dc2626";

    } else {

        classificacao = "Obesidade grau III";

        mensagem = "O resultado está na faixa de obesidade grau III. É importante buscar avaliação e acompanhamento profissional.";

        cor = "#991b1b";
    }

    // Atualizando as informações na tela

    classificacaoIMC.textContent = classificacao;

    classificacaoIMC.style.color = cor;

    valorIMC.style.color = cor;

    mensagemIMC.textContent = mensagem;

    // Mostrando o resultado

    resultado.classList.remove("hidden");

});


// Evento para limpar os dados

formulario.addEventListener("reset", function() {

    resultado.classList.add("hidden");

    resultadoNome.textContent = "";

    valorIMC.textContent = "0.0";

    classificacaoIMC.textContent = "";

    mensagemIMC.textContent = "";

});
