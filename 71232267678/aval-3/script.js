
const formulario = document.querySelector("#form-imc");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Receber os dados
    const nome = document.querySelector("#nome").value.trim();
    const peso = Number(document.querySelector("#peso").value);
    const altura = Number(document.querySelector("#altura").value);

    // Validar os dados
    if (nome.length < 2 || peso <= 0 || altura <= 0 ||
        !Number.isFinite(peso) || !Number.isFinite(altura)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular o IMC
    const imc = peso / (altura * altura);

    // Classificar o IMC
    let classificacao = "";
    let classe = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classe = "alerta";
    } else if (imc < 25) {
        classificacao = "Peso normal";
        classe = "normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        classe = "alerta";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
        classe = "perigo";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
        classe = "perigo";
    } else {
        classificacao = "Obesidade grau III";
        classe = "perigo";
    }

    // Exibir resultado
    document.querySelector("#resultado").hidden = false;

    document.querySelector("#nome-resultado").textContent =
        "Paciente: " + nome;

    document.querySelector("#peso-resultado").textContent =
        "Peso: " + peso + " kg";

    document.querySelector("#altura-resultado").textContent =
        "Altura: " + altura + " m";

    document.querySelector("#valor-imc").textContent =
        "IMC: " + imc.toFixed(2);

    const elementoClassificacao =
        document.querySelector("#classificacao");

    elementoClassificacao.textContent =
        "Classificação: " + classificacao;

    elementoClassificacao.className = classe;
});
