
const formulario = document.getElementById("formIMC");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Capturar os valores informados
    const peso = parseFloat(
        document.getElementById("peso").value
    );

    const altura = parseFloat(
        document.getElementById("altura").value
    );

    const resultado = document.getElementById("resultado");

    // Validar os dados
    if (
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        resultado.innerHTML = "Informe valores válidos!";
        return;
    }

    // Calcular IMC
    const imc = peso / (altura * altura);

    let classificacao = "";
    let classeCSS = "";

    // Verificar classificação
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classeCSS = "alerta";

    } else if (imc < 25) {
        classificacao = "Peso normal";
        classeCSS = "normal";

    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        classeCSS = "alerta";

    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
        classeCSS = "obesidade";

    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
        classeCSS = "obesidade";

    } else {
        classificacao = "Obesidade grau III";
        classeCSS = "obesidade";
    }

    // Exibir resultado
    resultado.innerHTML = `
        <div class="${classeCSS}">
            Seu IMC é: ${imc.toFixed(2)}
            <br>
            Classificação: ${classificacao}
        </div>
    `;

});

