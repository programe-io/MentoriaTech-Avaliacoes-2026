
function calcularIMC() {

    const peso = parseFloat(
        document.getElementById("peso").value
    );

    const altura = parseFloat(
        document.getElementById("altura").value.replace(",", ".")
    );

    const valor = document.getElementById("valor");
    const classificacao = document.getElementById("classificacao");

    // Validação dos campos

    if (
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        valor.innerText = "--";
        classificacao.innerText =
            "Por favor, informe um peso e uma altura válidos.";
        return;
    }

    // Cálculo do IMC

    const imc = peso / (altura * altura);

    valor.innerText = imc.toFixed(2);

    // Classificação

    if (imc < 18.5) {

        classificacao.innerText = "Abaixo do peso";

    } else if (imc < 25) {

        classificacao.innerText = "Peso normal";

    } else if (imc < 30) {

        classificacao.innerText = "Sobrepeso";

    } else {

        classificacao.innerText = "Obesidade";

    }

}
