
const form = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (
        !nome ||
        !Number.isInteger(idade) || idade < 1 || idade > 120 ||
        !Number.isFinite(peso) || peso <= 0 ||
        !Number.isFinite(altura) || altura <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const imc = peso / (altura * altura);

    let classificacao = "";
    let mensagem = "";
    let cor = "";

    if (idade < 20) {
        classificacao = "Avaliação específica por idade necessária";
        mensagem = "Para crianças e adolescentes, o IMC deve ser avaliado considerando idade e sexo. Consulte um profissional de saúde.";
        cor = "azul";
    } else if (imc < 18.5) {
        classificacao = "Abaixo da faixa de referência";
        mensagem = "O resultado está abaixo da faixa de referência para adultos.";
        cor = "azul";
    } else if (imc < 25) {
        classificacao = "Faixa de referência";
        mensagem = "O resultado está dentro da faixa de referência para adultos.";
        cor = "verde";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        mensagem = "O resultado está acima da faixa de referência para adultos.";
        cor = "vermelho";
    } else {
        classificacao = "Obesidade";
        mensagem = "O resultado está acima da faixa de referência para adultos.";
        cor = "vermelho";
    }

    resultado.className = "resultado " + cor;
    resultado.style.display = "block";

    const nomeSeguro = document.createElement("p");
    nomeSeguro.textContent = "Nome: " + nome;

    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>
        <p id="nomeResultado"></p>
        <p><strong>Idade:</strong> ${idade} anos</p>
        <p><strong>Peso:</strong> ${peso} kg</p>
        <p><strong>Altura:</strong> ${altura} m</p>
        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
        <p><strong>Classificação:</strong> ${classificacao}</p>
        <p>${mensagem}</p>
        <small>O IMC é uma medida de referência e não substitui uma avaliação profissional.</small>
    `;

    resultado.querySelector("#nomeResultado").textContent =
        nomeSeguro.textContent;
});
