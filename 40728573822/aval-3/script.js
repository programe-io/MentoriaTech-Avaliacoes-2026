
// Selecionar elementos do HTML
const formulario = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

// Função para calcular o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Função para classificar o IMC de adultos
function classificarIMC(imc) {
    if (imc < 18.5) {
        return {
            texto: "Baixo peso",
            classe: "baixo",
            mensagem: "O valor está abaixo da faixa de referência para adultos."
        };
    }

    if (imc < 25) {
        return {
            texto: "Peso adequado",
            classe: "adequado",
            mensagem: "O valor está na faixa de referência considerada adequada para adultos."
        };
    }

    if (imc < 30) {
        return {
            texto: "Sobrepeso",
            classe: "sobrepeso",
            mensagem: "O valor está acima da faixa de referência considerada adequada para adultos."
        };
    }

    return {
        texto: "Obesidade",
        classe: "obesidade",
        mensagem: "O valor está na faixa classificada como obesidade para adultos. A interpretação individual requer avaliação profissional."
    };
}

// Função para formatar números
function formatar(numero, casas) {
    return numero.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

// Função para mostrar o resultado
function mostrarResultado(nome, peso, altura, imc) {

    const classificacao = classificarIMC(imc);

    document.getElementById("resultadoNome").textContent = nome;

    document.getElementById("resultadoPeso").textContent =
        formatar(peso, 2) + " kg";

    document.getElementById("resultadoAltura").textContent =
        formatar(altura, 2) + " m";

    document.getElementById("valorIMC").textContent =
        formatar(imc, 2);

    const selo = document.getElementById("classificacao");

    selo.textContent = classificacao.texto;
    selo.className = "selo " + classificacao.classe;

    document.getElementById("mensagemIMC").textContent =
        classificacao.mensagem +
        " O IMC isolado não representa um diagnóstico.";

    resultado.hidden = false;

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Evento de envio do formulário
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber dados do paciente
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

    // Calcular o IMC
    const imc = calcularIMC(peso, altura);

    // Exibir resultado
    mostrarResultado(nome, peso, altura, imc);

});

// Limpar resultado ao resetar o formulário
formulario.addEventListener("reset", function() {
    resultado.hidden = true;
});
