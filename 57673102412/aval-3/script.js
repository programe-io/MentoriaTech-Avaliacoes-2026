
function calcularIMC() {

    // Receber os dados
    let nome = document.getElementById("nome").value.trim();
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    // Validar os campos
    if (nome === "" || peso <= 0 || altura <= 0 ||
        document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === "") {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    let classificacao = "";
    let classe = "";

    // Classificar o IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classe = "abaixo";

    } else if (imc < 25) {
        classificacao = "Peso normal";
        classe = "normal";

    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        classe = "sobrepeso";

    } else {
        classificacao = "Obesidade";
        classe = "obesidade";
    }

    // Mostrar resultado
    resultado.innerHTML = `
        <h3>Resultado de ${nome}</h3>

        <p><strong>Peso:</strong> ${peso} kg</p>

        <p><strong>Altura:</strong> ${altura} m</p>

        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>

        <p class="classificacao ${classe}">
            ${classificacao}
        </p>
    `;
}
