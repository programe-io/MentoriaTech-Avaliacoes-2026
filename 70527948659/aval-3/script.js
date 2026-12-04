
const formulario = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Recebendo os dados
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
    let classe = "";

    // Classificando o IMC (adultos)
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        mensagem = "O resultado indica peso abaixo da faixa de referência.";
        classe = "atencao";

    } else if (imc < 25) {
        classificacao = "Peso normal";
        mensagem = "O resultado está dentro da faixa de referência.";

        classe = "normal";

    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        mensagem = "O resultado indica peso acima da faixa de referência.";
        classe = "atencao";

    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
        mensagem = "O resultado indica obesidade grau I.";
        classe = "alerta";

    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
        mensagem = "O resultado indica obesidade grau II.";
        classe = "alerta";

    } else {
        classificacao = "Obesidade grau III";
        mensagem = "O resultado indica obesidade grau III.";
        classe = "alerta";
    }

    // Exibindo o resultado
    resultado.className = "resultado " + classe;

    resultado.innerHTML = `
        <h2>Resultado do paciente</h2>

        <p><strong>Nome:</strong> ${nome.replace(/[&<>"']/g, function(c) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c];
        })}</p>

        <p><strong>Altura:</strong> ${altura.toFixed(2)} m</p>

        <p><strong>Peso:</strong> ${peso.toFixed(1)} kg</p>

        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>

        <p><strong>Classificação:</strong> ${classificacao}</p>

        <p>${mensagem}</p>

        <small>
            O IMC é um indicador de triagem e não substitui
            uma avaliação individualizada por um profissional de saúde.
        </small>
    `;

    resultado.style.display = "block";

});
