
const formulario = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (peso <= 0 || altura <= 0 || !Number.isFinite(peso) ||
        !Number.isFinite(altura) || altura > 3) {
        resultado.innerHTML = `
            <h2>Por favor, informe valores válidos!</h2>
        `;
        return;
    }

    const imc = peso / (altura * altura);

    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso adequado";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    resultado.innerHTML = `
        <h2>Resultado do seu IMC</h2>

        <div class="valor">${imc.toFixed(2)}</div>

        <p><strong>Classificação:</strong></p>
        <p>${classificacao}</p>
    `;
});

formulario.addEventListener("reset", function() {
    resultado.innerHTML = `
        <h2>Seu resultado aparecerá aqui</h2>
    `;
});
