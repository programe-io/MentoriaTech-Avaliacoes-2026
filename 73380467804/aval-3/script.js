
const formulario = document.getElementById("formIMC");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados do paciente
    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validar os dados
    if (nome === "" || peso <= 0 || altura <= 0 ||
        !Number.isFinite(peso) || !Number.isFinite(altura)) {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular o IMC
    const imc = peso / (altura * altura);

    let classificacao = "";
    let mensagem = "";
    let classe = "";

    // Classificar o IMC (referência para adultos)
    if (imc < 18.5) {

        classificacao = "Abaixo do peso";
        mensagem = "O resultado está abaixo da faixa de referência. Procure orientação profissional.";
        classe = "alerta";

    } else if (imc < 25) {

        classificacao = "Peso adequado";
        mensagem = "O resultado está dentro da faixa de referência.";
        classe = "normal";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";
        mensagem = "O resultado está acima da faixa de referência. Procure orientação profissional.";
        classe = "alerta";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";
        mensagem = "O resultado indica obesidade grau I. Procure acompanhamento profissional.";
        classe = "perigo";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";
        mensagem = "O resultado indica obesidade grau II. Procure acompanhamento profissional.";
        classe = "perigo";

    } else {

        classificacao = "Obesidade grau III";
        mensagem = "O resultado indica obesidade grau III. Procure acompanhamento profissional.";
        classe = "perigo";
    }

    // Exibir os resultados
    document.getElementById("paciente").textContent =
        "Paciente: " + nome;

    document.getElementById("valorIMC").textContent =
        "IMC: " + imc.toFixed(2);

    const campoClassificacao =
        document.getElementById("classificacao");

    campoClassificacao.textContent =
        "Classificação: " + classificacao;

    campoClassificacao.className = classe;

    document.getElementById("mensagem").textContent =
        "Informação: " + mensagem;

    document.getElementById("resultado").hidden = false;

});
