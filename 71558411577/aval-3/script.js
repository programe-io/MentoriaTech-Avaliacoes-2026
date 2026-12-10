
function calcularIMC() {

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value;

    let peso = parseFloat(
        document.getElementById("peso").value
    );

    let altura = parseFloat(
        document.getElementById("altura").value
    );

    // Verificar se os campos foram preenchidos
    if (
        nome.trim() === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        document.getElementById("erro").innerHTML =
            "Preencha todos os campos corretamente!";

        document.getElementById("resultado").style.display =
            "none";

        return;
    }

    // Limpar mensagem de erro
    document.getElementById("erro").innerHTML = "";

    // Calcular o IMC
    let imc = peso / (altura * altura);

    let classificacao = "";

    // Classificar o IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    }

    else if (imc < 25) {
        classificacao = "Peso normal";
    }

    else if (imc < 30) {
        classificacao = "Sobrepeso";
    }

    else if (imc < 35) {
        classificacao = "Obesidade grau I";
    }

    else if (imc < 40) {
        classificacao = "Obesidade grau II";
    }

    else {
        classificacao = "Obesidade grau III";
    }

    // Exibir os resultados na tela
    document.getElementById("rNome").innerHTML = nome;

    document.getElementById("rIMC").innerHTML =
        imc.toFixed(2).replace(".", ",");

    document.getElementById("rClassificacao").innerHTML =
        classificacao;

    // Mostrar a área de resultado
    document.getElementById("resultado").style.display = "block";

}
