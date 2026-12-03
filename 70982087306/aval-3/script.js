
const formulario = document.getElementById("formIMC");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Capturar dados do paciente
    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const sexo = document.getElementById("sexo").value;
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validar informações
    if (
        !nome ||
        !sexo ||
        !Number.isFinite(idade) ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        idade < 1 ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const nomeResultado = document.getElementById("nomeResultado");
    const valorIMC = document.getElementById("valorIMC");
    const classificacao = document.getElementById("classificacao");
    const profissional = document.getElementById("profissional");

    // Exibir nome
    nomeResultado.textContent = "Paciente: " + nome;

    // Calcular IMC
    const imc = peso / (altura * altura);

    valorIMC.textContent = imc.toFixed(2);

    // Não aplicar classificação adulta a menores de 20 anos
    if (idade < 20) {
        classificacao.textContent =
            "Avaliação por idade e sexo necessária";

        profissional.textContent =
            "Recomenda-se avaliação com pediatra ou médico de família. " +
            "O IMC deve ser interpretado por curvas de crescimento " +
            "específicas para idade e sexo.";

        return;
    }

    // Classificação para adultos
    let resultado = "";
    let recomendacao = "";

    if (imc < 18.5) {
        resultado = "Abaixo do peso";

        recomendacao =
            "Procure um nutricionista e um médico de família " +
            "para investigar possíveis causas e avaliar seu estado nutricional.";

    } else if (imc < 25) {
        resultado = "Peso adequado";

        recomendacao =
            "Mantenha hábitos saudáveis. Um nutricionista pode " +
            "orientar uma alimentação equilibrada.";

    } else if (imc < 30) {
        resultado = "Sobrepeso";

        recomendacao =
            "Um nutricionista pode ajudar no planejamento alimentar. " +
            "Considere também uma avaliação com médico de família.";

    } else if (imc < 35) {
        resultado = "Obesidade grau I";

        recomendacao =
            "Procure um médico de família ou endocrinologista " +
            "e um nutricionista para avaliação individualizada.";

    } else if (imc < 40) {
        resultado = "Obesidade grau II";

        recomendacao =
            "Recomenda-se avaliação com médico de família ou endocrinologista, " +
            "além de acompanhamento nutricional.";

    } else {
        resultado = "Obesidade grau III";

        recomendacao =
            "Procure avaliação médica para acompanhamento multidisciplinar. " +
            "Endocrinologista, nutricionista e outros profissionais " +
            "podem participar do cuidado conforme a necessidade.";
    }

    // Particularidade para idosos
    if (idade >= 60) {
        recomendacao +=
            " Por ser uma pessoa idosa, também é importante avaliar " +
            "massa muscular, funcionalidade e estado nutricional.";
    }

    // Mostrar resultados
    classificacao.textContent = resultado;
    profissional.textContent = recomendacao;
});
