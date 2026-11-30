
const formulario = document.getElementById("imcForm");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Receber os dados
    let nome = document.getElementById("nome").value.trim();
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    // Validar os dados
    if (
        nome === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Informe dados válidos!");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Classificar o resultado
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Faixa de peso considerada adequada";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    // Exibir o resultado
    document.getElementById("paciente").textContent =
        "Paciente: " + nome;

    document.getElementById("valorIMC").textContent =
        imc.toFixed(2);

    document.getElementById("classificacao").textContent =
        classificacao;

    document.getElementById("resultado").classList.remove("hidden");
});
