const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // 1. Receber os dados do paciente
    const nome = document.getElementById("nome").value.trim();
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    // 2. Validar os dados
    if (
        nome === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Por favor, preencha todos os campos corretamente!");
        return;
    }

    // 3. Calcular o IMC
    const imc = peso / (altura * altura);

    let classificacao = "";
    let informacao = "";
    let cor = "";

    // 4. Identificar a classificação do IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        informacao = "O paciente está abaixo do peso recomendado para adultos.";
        cor = "#e69500";

    } else if (imc < 25) {
        classificacao = "Peso normal";
        informacao = "O paciente está dentro da faixa de peso considerada normal para adultos.";
        cor = "#2e7d32";

    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        informacao = "O paciente apresenta sobrepeso. Recomenda-se atenção aos hábitos alimentares.";
        cor = "#ef8c00";

    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
        informacao = "O paciente apresenta obesidade grau I. Recomenda-se acompanhamento profissional.";
        cor = "#d32f2f";

    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
        informacao = "O paciente apresenta obesidade grau II. Recomenda-se avaliação de saúde.";
        cor = "#c62828";

    } else {
        classificacao = "Obesidade grau III";
        informacao = "O paciente apresenta obesidade grau III. É importante buscar acompanhamento profissional.";
        cor = "#b71c1c";
    }

    // 5. Exibir os resultados na página
    document.getElementById("nomePaciente").textContent = nome;

    document.getElementById("valorIMC").textContent =
        imc.toFixed(2).replace(".", ",") + " kg/m²";

    document.getElementById("classificacao").textContent =
        classificacao;

    document.getElementById("classificacao").style.color = cor;

    document.getElementById("informacao").textContent =
        informacao;

    document.getElementById("resultado").style.display = "block";
