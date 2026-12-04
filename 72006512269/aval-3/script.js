
const formulario = document.getElementById("formIMC");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber informações
    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Verificar dados
    if (!nome || !Number.isFinite(peso) ||
        !Number.isFinite(altura) || peso <= 0 || altura <= 0) {

        alert("Por favor, preencha todos os campos corretamente!");
        return;
    }

    // Calcular IMC
    const imc = peso / (altura * altura);

    // Identificar classificação
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    // Mostrar resultado
    const resultado = document.getElementById("resultado");

    resultado.style.display = "block";

    const nomeSeguro = document.createElement("p");
    nomeSeguro.innerHTML = "<strong>Paciente:</strong> ";
    nomeSeguro.appendChild(document.createTextNode(nome));

    resultado.innerHTML = "<h2>Resultado do IMC</h2>";
    resultado.appendChild(nomeSeguro);

    resultado.innerHTML += `
        <p><strong>Peso:</strong> ${peso} kg</p>
        <p><strong>Altura:</strong> ${altura} m</p>
        <p><strong>Seu IMC:</strong> ${imc.toFixed(2)}</p>
        <p><strong>Classificação:</strong> ${classificacao}</p>
    `;

});
