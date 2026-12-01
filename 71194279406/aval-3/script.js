
const formulario = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0 ||
        altura > 3
    ) {
        resultado.innerHTML = `
            <h3>Informe valores válidos!</h3>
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
        <h3>SEU RESULTADO</h3>

        <div class="valor">
            ${imc.toFixed(2)}
        </div>

        <p class="classificacao">
            ${classificacao}
        </p>
    `;
});

formulario.addEventListener("reset", function() {

    resultado.innerHTML = `
        <p>Seu resultado aparecerá aqui.</p>
    `;

});
