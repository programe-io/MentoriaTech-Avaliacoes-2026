
function calcularIMC() {

    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    const resultado = document.getElementById("resultado");
    const recomendacao = document.getElementById("recomendacao");

    resultado.innerHTML = "";
    recomendacao.innerHTML = "";

    if (
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        resultado.innerHTML = "Informe um peso e uma altura válidos.";
        return;
    }

    const imc = peso / (altura * altura);

    resultado.innerHTML =
        "Seu IMC é: <strong>" + imc.toFixed(2) + "</strong>";

    recomendacao.innerHTML =
        "<strong>Orientação:</strong><br>" +
        "O resultado isolado não permite avaliar sua saúde. " +
        "Procure um profissional de saúde para interpretar " +
        "a medida considerando sua idade, histórico e outros fatores.";
}

function limpar() {

    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    document.getElementById("resultado").innerHTML =
        "Seu resultado aparecerá aqui.";

    document.getElementById("recomendacao").innerHTML = "";
}
