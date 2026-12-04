
function calcularIMC() {

    const peso = parseFloat(
        document.getElementById("peso").value
    );

    const alturaCM = parseFloat(
        document.getElementById("altura").value
    );

    const erro = document.getElementById("erro");
    const resultado = document.getElementById("resultado");

    erro.style.display = "none";
    resultado.style.display = "none";

    // Validar os campos
    if (
        !Number.isFinite(peso) ||
        !Number.isFinite(alturaCM) ||
        peso <= 0 ||
        alturaCM <= 0
    ) {
        erro.innerText =
            "Informe um peso e uma altura válidos.";

        erro.style.display = "block";
        return;
    }

    // Converter altura para metros
    const altura = alturaCM / 100;

    // Calcular IMC
    const imc = peso / (altura * altura);

    let classificacao = "";
    let cor = "";
    let mensagem = "";

    // Classificação do IMC para adultos
    if (imc < 18.5) {

        classificacao = "Abaixo do peso";
        cor = "#e6a700";
        mensagem = "IMC abaixo da faixa de referência.";

    } else if (imc < 25) {

        classificacao = "Peso adequado";
        cor = "#198754";
        mensagem = "IMC dentro da faixa de referência.";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";
        cor = "#e6a700";
        mensagem = "IMC na faixa de sobrepeso.";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";
        cor = "#dc6b20";
        mensagem = "IMC na faixa de obesidade grau I.";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";
        cor = "#dc3545";
        mensagem = "IMC na faixa de obesidade grau II.";

    } else {

        classificacao = "Obesidade grau III";
        cor = "#a00000";
        mensagem = "IMC na faixa de obesidade grau III.";

    }

    // Mostrar resultado
    document.getElementById("valorIMC").innerText =
        imc.toFixed(2);

    document.getElementById("classificacao").innerText =
        classificacao;

    document.getElementById("classificacao").style.color =
        cor;

    document.getElementById("mensagem").innerText =
        mensagem;

    resultado.style.display = "block";
}

// Limpar os campos
function limparDados() {

    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    document.getElementById("resultado").style.display = "none";

    document.getElementById("erro").style.display = "none";

}
