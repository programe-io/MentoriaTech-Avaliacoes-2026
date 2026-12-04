const formulario = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Entrada de dados
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Verificação dos dados
    if (peso <= 0 || altura <= 0 ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura)) {

        resultado.innerHTML = `
            <h2>Dados inválidos</h2>
            <p>Informe um peso e uma altura válidos.</p>
        `;
        return;
    }

    // Processamento
    const imc = peso / (altura * altura);

    let classificacao;

    // Classificação de referência para adultos
    if (imc < 18.5) {
        classificacao = "Abaixo da faixa de referência";
    } else if (imc < 25) {
        classificacao = "Faixa de referência";
    } else if (imc < 30) {
        classificacao = "Acima da faixa de referência";
    } else {
        classificacao = "Faixa de obesidade";
    }

    // Saída de dados
    resultado.innerHTML = `
        <h2>Seu resultado</h2>
        <p>IMC: <strong>${imc.toFixed(2)}</strong></p>
        <p>${classificacao}</p>
    `;
});
