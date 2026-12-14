
// Capturar o formulário
const formIMC = document.getElementById("formIMC");

// Capturar a área de resultado
const resultado = document.getElementById("resultado");


// Evento de envio do formulário
formIMC.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados do paciente
    const nome = document.getElementById("nome").value.trim();

    const peso = Number(document.getElementById("peso").value);

    const altura = Number(document.getElementById("altura").value);


    // Validar os dados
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


    // Calcular IMC
    const imc = peso / (altura * altura);


    // Identificar a classificação
    let classificacao = "";

    if (imc < 18.5) {

        classificacao = "Abaixo do peso";

    } else if (imc < 25) {

        classificacao = "Peso normal";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";

    } else {

        classificacao = "Obesidade grau III";

    }


    // Exibir informações do paciente
    document.getElementById("nomeResultado").textContent =
        "Paciente: " + nome;

    document.getElementById("imcResultado").textContent =
        "IMC: " + imc.toFixed(2);

    document.getElementById("classificacao").textContent =
        "Classificação: " + classificacao;


    // Mostrar resultado
    resultado.style.display = "block";

});
