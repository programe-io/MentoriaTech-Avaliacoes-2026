
// Capturar os elementos do HTML

const formulario = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");
const novoCalculo = document.getElementById("novoCalculo");

// Evento para calcular o IMC

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados do paciente

    const nome = document.getElementById("nome").value.trim();
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    // Validar os dados

    if (!nome || !Number.isFinite(peso) ||
        !Number.isFinite(altura) || peso <= 0 || altura <= 0) {

        alert("Por favor, informe dados válidos!");
        return;
    }

    // Calcular o IMC

    const imc = peso / (altura * altura);

    let classificacao = "";
    let informacao = "";

    // Verificar a classificação do IMC

    if (imc < 18.5) {

        classificacao = "Abaixo do peso";
        informacao = "O IMC está abaixo da faixa de referência. Recomenda-se avaliação nutricional.";

    } else if (imc < 25) {

        classificacao = "Peso normal";
        informacao = "O IMC está dentro da faixa considerada adequada para adultos.";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";
        informacao = "O IMC indica sobrepeso. Recomenda-se avaliar os hábitos alimentares e a atividade física.";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";
        informacao = "Recomenda-se acompanhamento com um profissional de saúde.";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";
        informacao = "Recomenda-se acompanhamento com um profissional de saúde.";

    } else {

        classificacao = "Obesidade grau III";
        informacao = "Recomenda-se acompanhamento com um profissional de saúde.";
    }

    // Exibir os dados do paciente

    document.getElementById("resNome").textContent = nome;

    document.getElementById("resPeso").textContent =
        peso.toFixed(2);

    document.getElementById("resAltura").textContent =
        altura.toFixed(2);

    document.getElementById("resIMC").textContent =
        imc.toFixed(2).replace(".", ",");

    document.getElementById("classificacao").textContent =
        classificacao;

    document.getElementById("informacao").textContent =
        informacao;

    // Mostrar o resultado

    resultado.hidden = false;

});

// Limpar os campos para um novo cálculo

novoCalculo.addEventListener("click", function() {

    formulario.reset();

    resultado.hidden = true;

});
