
// ========================================
// SISTEMA DE AVALIAÇÃO DE IMC
// ========================================

// CAPTURAR ELEMENTOS HTML

const formIMC = document.getElementById("formIMC");

const nome = document.getElementById("nome");
const peso = document.getElementById("peso");
const altura = document.getElementById("altura");

const resultado = document.getElementById("resultado");

const resultadoNome = document.getElementById("resultadoNome");
const valorIMC = document.getElementById("valorIMC");
const classificacao = document.getElementById("classificacao");

const resultadoPeso = document.getElementById("resultadoPeso");
const resultadoAltura = document.getElementById("resultadoAltura");

const mensagemResultado = document.getElementById("mensagemResultado");

const novoCalculo = document.getElementById("novoCalculo");


// ========================================
// RECEBER DADOS DO PACIENTE
// ========================================

formIMC.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber informações
    const nomePaciente = nome.value.trim();

    const pesoPaciente = Number(peso.value);

    const alturaPaciente = Number(altura.value);


    // ====================================
    // VALIDAR INFORMAÇÕES
    // ====================================

    if (nomePaciente === "") {

        alert("Informe o nome do paciente!");

        nome.focus();

        return;
    }

    if (
        !Number.isFinite(pesoPaciente) ||
        pesoPaciente <= 0 ||
        pesoPaciente > 500
    ) {

        alert("Informe um peso válido!");

        peso.focus();

        return;
    }

    if (
        !Number.isFinite(alturaPaciente) ||
        alturaPaciente < 0.5 ||
        alturaPaciente > 2.8
    ) {

        alert("Informe uma altura válida em metros!");

        altura.focus();

        return;
    }


    // ====================================
    // CALCULAR IMC
    // ====================================

    // Fórmula:
    // IMC = Peso / Altura²

    const imc = pesoPaciente / (alturaPaciente ** 2);


    // ====================================
    // CLASSIFICAR RESULTADO
    // ====================================

    let categoria = "";
    let mensagem = "";
    let classeCSS = "";

    if (imc < 18.5) {

        categoria = "Abaixo do peso";

        mensagem =
            "O IMC está abaixo da faixa de referência para adultos. " +
            "Recomenda-se uma avaliação individualizada com um profissional de saúde.";

        classeCSS = "underweight";

    }

    else if (imc < 25) {

        categoria = "Peso adequado";

        mensagem =
            "O IMC está dentro da faixa de referência para adultos. " +
            "Mantenha hábitos saudáveis e acompanhamento preventivo.";

        classeCSS = "normal";

    }

    else if (imc < 30) {

        categoria = "Sobrepeso";

        mensagem =
            "O resultado está na faixa de sobrepeso. " +
            "É recomendável avaliar outros indicadores de saúde com um profissional.";

        classeCSS = "overweight";

    }

    else if (imc < 35) {

        categoria = "Obesidade grau I";

        mensagem =
            "O resultado está na faixa de obesidade grau I. " +
            "Procure orientação profissional para uma avaliação completa.";

        classeCSS = "obesity";

    }

    else if (imc < 40) {

        categoria = "Obesidade grau II";

        mensagem =
            "O resultado está na faixa de obesidade grau II. " +
            "É importante buscar acompanhamento de um profissional de saúde.";

        classeCSS = "obesity";

    }

    else {

        categoria = "Obesidade grau III";

        mensagem =
            "O resultado está na faixa de obesidade grau III. " +
            "Recomenda-se avaliação e acompanhamento profissional.";

        classeCSS = "obesity";

    }


    // ====================================
    // EXIBIR RESULTADOS
    // ====================================

    resultadoNome.textContent = nomePaciente;

    valorIMC.textContent = imc.toFixed(2).replace(".", ",");

    classificacao.textContent = categoria;

    classificacao.className = "classification " + classeCSS;

    resultadoPeso.textContent =
        pesoPaciente.toFixed(2).replace(".", ",") + " kg";

    resultadoAltura.textContent =
        alturaPaciente.toFixed(2).replace(".", ",") + " m";

    mensagemResultado.textContent = mensagem;


    // Mostrar resultado
    resultado.classList.remove("hidden");

    // Rolar a página até o resultado
    resultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// ========================================
// REALIZAR NOVO CÁLCULO
// ========================================

novoCalculo.addEventListener("click", function() {

    // Limpar os campos
    formIMC.reset();

    // Ocultar resultado anterior
    resultado.classList.add("hidden");

    // Voltar ao formulário
    formIMC.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Focar no nome
    nome.focus();

});
