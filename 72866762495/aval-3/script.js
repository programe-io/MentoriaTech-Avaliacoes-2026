// ==========================================
// CALCULADORA DE IMC
// ==========================================

// Elementos HTML
const form = document.getElementById("formIMC");

const mensagem = document.getElementById("mensagem");

const resultado = document.getElementById("resultado");

// ==========================================
// CALCULAR IMC
// ==========================================

form.addEventListener("submit", function(evento) {

    evento.preventDefault();

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(
        document.getElementById("peso").value
    );

    let altura = Number(
        document.getElementById("altura").value
    );

    // ======================================
    // VALIDAR OS DADOS
    // ======================================

    if (nome.length < 2) {

        mensagem.textContent =
            "Digite um nome válido!";

        resultado.hidden = true;

        return;
    }

    if (!Number.isFinite(peso) || peso <= 0) {

        mensagem.textContent =
            "Digite um peso válido!";

        resultado.hidden = true;

        return;
    }

    if (!Number.isFinite(altura) || altura <= 0) {

        mensagem.textContent =
            "Digite uma altura válida!";

        resultado.hidden = true;

        return;
    }

    mensagem.textContent = "";

    // ======================================
    // CALCULAR O IMC
    // ======================================

    let imc = peso / (altura * altura);

    // ======================================
    // CLASSIFICAR O IMC
    // ======================================

    let classificacao;
    let orientacao;

    if (imc < 18.5) {

        classificacao = "Abaixo do peso";

        orientacao =
            "Seu IMC está abaixo da faixa considerada adequada para adultos.";

    } else if (imc < 25) {

        classificacao = "Peso normal";

        orientacao =
            "Seu IMC está dentro da faixa considerada adequada para adultos.";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";

        orientacao =
            "Seu IMC está acima da faixa considerada adequada para adultos.";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";

        orientacao =
            "Seu IMC está na faixa de obesidade grau I.";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";

        orientacao =
            "Seu IMC está na faixa de obesidade grau II.";

    } else {

        classificacao = "Obesidade grau III";

        orientacao =
            "Seu IMC está na faixa de obesidade grau III.";

    }

    // ======================================
    // EXIBIR RESULTADOS
    // ======================================

    document.getElementById("resultadoNome").textContent =
        nome;

    document.getElementById("resultadoPeso").textContent =
        peso.toFixed(2) + " kg";

    document.getElementById("resultadoAltura").textContent =
        altura.toFixed(2) + " m";

    document.getElementById("valorIMC").textContent =
        imc.toFixed(2);

    document.getElementById("classificacao").textContent =
        classificacao;

    document.getElementById("orientacao").textContent =
        orientacao;

    // Mostrar o resultado
    resultado.hidden = false;

});