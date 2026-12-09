
function calcularIMC() {

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let pesoTexto = document.getElementById("peso").value;
    let alturaTexto = document.getElementById("altura").value;

    let peso = Number(pesoTexto);
    let altura = Number(alturaTexto);

    let resultado = document.getElementById("resultado");

    // Validar os dados
    if (
        nome === "" ||
        pesoTexto === "" ||
        alturaTexto === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    let classificacao = "";
    let classe = "";

    // Classificar o IMC
    if (imc < 18.5) {

        classificacao = "Abaixo do peso";
        classe = "alerta";

    } else if (imc < 25) {

        classificacao = "Peso normal";
        classe = "normal";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";
        classe = "alerta";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";
        classe = "alerta";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";
        classe = "alerta";

    } else {

        classificacao = "Obesidade grau III";
        classe = "alerta";
    }

    // Exibir informações
    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>

        <p><strong>Nome:</strong> ${nome}</p>

        <p><strong>Peso:</strong> ${peso} kg</p>

        <p><strong>Altura:</strong> ${altura} m</p>

        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>

        <p><strong>Classificação:</strong></p>

        <p class="${classe}">${classificacao}</p>
    `;
}
