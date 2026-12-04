
// SELECIONANDO OS ELEMENTOS

const formulario = document.getElementById("formIMC");

const resultado = document.getElementById("resultado");

const mensagemNome = document.getElementById("mensagemNome");

const valorIMC = document.getElementById("valorIMC");

const classificacao = document.getElementById("classificacao");

const mensagem = document.getElementById("mensagem");

const botaoLimpar = document.getElementById("limpar");


// FUNÇÃO PARA CALCULAR O IMC

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // RECEBENDO OS DADOS DO PACIENTE

    const nome = document.getElementById("nome").value.trim();

    const peso = Number(
        document.getElementById("peso").value
    );

    const alturaCM = Number(
        document.getElementById("altura").value
    );

    // VALIDANDO AS INFORMAÇÕES

    if (!nome || !Number.isFinite(peso) ||
        !Number.isFinite(alturaCM) ||
        peso <= 0 || alturaCM <= 0) {

        alert("Por favor, preencha todos os campos corretamente!");

        return;
    }

    // CONVERTENDO ALTURA DE CM PARA METROS

    const altura = alturaCM / 100;

    // CALCULANDO O IMC

    const imc = peso / (altura * altura);

    // EXIBINDO O RESULTADO

    mensagemNome.textContent = "Paciente: " + nome;

    valorIMC.textContent = imc.toFixed(2).replace(".", ",");

    // CLASSIFICANDO O IMC

    let categoria = "";
    let orientacao = "";

    if (imc < 18.5) {

        categoria = "Abaixo do peso";

        orientacao = "Seu IMC está abaixo da faixa de referência. Procure orientação de um profissional de saúde.";

    }

    else if (imc < 25) {

        categoria = "Peso adequado";

        orientacao = "Seu IMC está dentro da faixa considerada adequada para adultos. Continue cuidando da sua saúde!";

    }

    else if (imc < 30) {

        categoria = "Sobrepeso";

        orientacao = "Seu IMC indica sobrepeso. Uma avaliação profissional pode ajudar a orientar os cuidados com sua saúde.";

    }

    else if (imc < 35) {

        categoria = "Obesidade grau I";

        orientacao = "Seu IMC indica obesidade grau I. Procure acompanhamento de um profissional de saúde.";

    }

    else if (imc < 40) {

        categoria = "Obesidade grau II";

        orientacao = "Seu IMC indica obesidade grau II. É importante buscar acompanhamento profissional.";

    }

    else {

        categoria = "Obesidade grau III";

        orientacao = "Seu IMC indica obesidade grau III. Procure acompanhamento de uma equipe de saúde.";

    }

    // MOSTRANDO A CLASSIFICAÇÃO

    classificacao.textContent = categoria;

    mensagem.textContent = orientacao;

    // MOSTRANDO A ÁREA DE RESULTADO

    resultado.hidden = false;

    // ROLANDO A TELA ATÉ O RESULTADO

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// BOTÃO PARA LIMPAR OS DADOS

botaoLimpar.addEventListener("click", function() {

    formulario.reset();

    resultado.hidden = true;

    document.getElementById("nome").focus();

});
