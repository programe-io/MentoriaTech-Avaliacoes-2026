
// ======================================
// CALCULADORA DE IMC E IMS
// ======================================

function calcular() {

    // Capturar os valores dos campos
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const idade = parseInt(document.getElementById("idade").value);
    const sexo = document.getElementById("sexo").value;

    // Validar informações
    if (
        isNaN(peso) || isNaN(altura) || isNaN(idade) ||
        peso <= 0 || altura <= 0 || idade <= 0 || !sexo
    ) {
        alert("Por favor, preencha todos os campos corretamente!");
        return;
    }

    // Converter altura para metros
    const alturaMetros = altura / 100;

    // Calcular IMC
    const imc = peso / (alturaMetros * alturaMetros);

    // Classificação
    let classificacao = "";
    let mensagem = "";

    if (imc < 18.5) {

        classificacao = "Abaixo do peso";
        mensagem = "Seu IMC está abaixo da faixa de referência.";

    } else if (imc < 25) {

        classificacao = "Peso normal";
        mensagem = "Seu IMC está dentro da faixa de referência.";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";
        mensagem = "Seu IMC indica sobrepeso.";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";
        mensagem = "Seu IMC indica obesidade grau I.";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";
        mensagem = "Seu IMC indica obesidade grau II.";

    } else {

        classificacao = "Obesidade grau III";
        mensagem = "Seu IMC indica obesidade grau III.";
    }

    // Mostrar resultado
    document.getElementById("imc").textContent =
        imc.toFixed(2);

    document.getElementById("classificacao").textContent =
        classificacao;

    document.getElementById("mensagem").textContent =
        mensagem;

    document.getElementById("resultado").style.display = "block";
}


// ======================================
// LIMPAR CAMPOS
// ======================================

function limpar() {

    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("sexo").value = "";

    document.getElementById("resultado").style.display = "none";
}
