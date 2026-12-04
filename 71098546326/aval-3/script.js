
const formulario = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (peso <= 0 || altura <= 0) {
        alert("Informe valores válidos!");
        return;
    }

    const imc = peso / (altura * altura);

    let classificacao;
    let informacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        informacao = "O resultado está abaixo da faixa de referência. Procure orientação profissional.";
    } 
    else if (imc < 25) {
        classificacao = "Faixa de peso adequada";
        informacao = "O resultado está dentro da faixa de referência para adultos.";
    } 
    else if (imc < 30) {
        classificacao = "Sobrepeso";
        informacao = "O resultado está acima da faixa de referência. Converse com um profissional de saúde.";
    } 
    else if (imc < 35) {
        classificacao = "Obesidade grau I";
        informacao = "O resultado indica uma faixa que merece avaliação individualizada.";
    } 
    else if (imc < 40) {
        classificacao = "Obesidade grau II";
        informacao = "É recomendado buscar avaliação de um profissional de saúde.";
    } 
    else {
        classificacao = "Obesidade grau III";
        informacao = "É importante procurar acompanhamento profissional para uma avaliação individualizada.";
    }

    resultado.style.display = "block";

    resultado.innerHTML = `
        <h3>Resultado do Paciente</h3>
        <p><strong>Nome:</strong> ${nome.replace(/[&<>"']/g, "")}</p>
        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
        <p><strong>Classificação:</strong> ${classificacao}</p>
        <p>${informacao}</p>
    `;
});
