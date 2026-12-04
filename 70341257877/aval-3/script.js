
const formulario = document.getElementById("imcForm");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Recebendo os dados do paciente
    const nome = document.getElementById("nome").value.trim();

    const altura = parseFloat(
        document.getElementById("altura").value
    );

    const peso = parseFloat(
        document.getElementById("peso").value
    );

    // Validando os dados
    if (!nome || !Number.isFinite(altura) ||
        !Number.isFinite(peso) || altura <= 0 || peso <= 0) {

        alert("Por favor, informe dados válidos!");
        return;
    }

    // Calculando o IMC
    const imc = peso / (altura * altura);

    let classificacao = "";
    let mensagem = "";

    // Identificando a classificação
    if (imc < 18.5) {

        classificacao = "Abaixo do peso";
        mensagem = "Seu IMC está abaixo da faixa de referência. Procure orientação de um profissional de saúde.";

    } else if (imc < 25) {

        classificacao = "Peso adequado";
        mensagem = "Seu IMC está na faixa considerada adequada para adultos.";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";
        mensagem = "Seu IMC indica sobrepeso. Considere conversar com um profissional de saúde.";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";
        mensagem = "Seu IMC indica obesidade grau I. Procure avaliação de um profissional de saúde.";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";
        mensagem = "Seu IMC indica obesidade grau II. É importante buscar acompanhamento profissional.";

    } else {

        classificacao = "Obesidade grau III";
        mensagem = "Seu IMC indica obesidade grau III. Procure acompanhamento profissional.";

    }

    // Exibindo os dados do paciente
    document.getElementById("resNome").textContent = nome;

    document.getElementById("resAltura").textContent =
        altura.toFixed(2) + " m";

    document.getElementById("resPeso").textContent =
        peso.toFixed(1) + " kg";

    document.getElementById("resIMC").textContent =
        imc.toFixed(2);

    document.getElementById("classificacao").textContent =
        classificacao;

    document.getElementById("mensagem").textContent =
        mensagem;

    // Mostrando a área de resultado
    document.getElementById("resultado").classList.remove("oculto");

});

// Limpando os dados
formulario.addEventListener("reset", function() {

    document.getElementById("resultado").classList.add("oculto");

});
