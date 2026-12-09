
document.getElementById("formIMC").addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultado = document.getElementById("resultado");

    if (peso <= 0 || altura <= 0) {
        resultado.innerHTML = "Digite valores válidos!";
        return;
    }

    const imc = peso / (altura * altura);
    let classificacao;
    let informacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        informacao = "Seu peso está abaixo do recomendado para adultos.";
    } else if (imc < 25) {
        classificacao = "Peso normal";
        informacao = "Seu peso está dentro da faixa adequada para adultos.";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        informacao = "Seu peso está acima da faixa adequada para adultos.";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
        informacao = "Resultado indica obesidade grau I.";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
        informacao = "Resultado indica obesidade grau II.";
    } else {
        classificacao = "Obesidade grau III";
        informacao = "Resultado indica obesidade grau III.";
    }

    resultado.innerHTML = `
        <h2>Resultado do paciente</h2>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
        <p><strong>Classificação:</strong> ${classificacao}</p>
        <p>${informacao}</p>
    `;
});
