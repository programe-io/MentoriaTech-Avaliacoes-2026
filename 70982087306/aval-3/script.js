
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Recebendo os dados
    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validando os dados
    if (!nome || idade <= 0 || peso <= 0 || altura <= 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calculando o IMC
    const imc = peso / (altura * altura);

    let classificacao = "";
    let classe = "";

    // Identificando a classificação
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

    // Exibindo o resultado
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <h2>Resultado do IMC</h2>

        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Idade:</strong> ${idade} anos</p>
        <p><strong>Peso:</strong> ${peso} kg</p>
        <p><strong>Altura:</strong> ${altura} m</p>

        <p><strong>Seu IMC:</strong> ${imc.toFixed(2)}</p>

        <p class="classificacao ${classe}">
            ${classificacao}
        </p>
    `;

});
