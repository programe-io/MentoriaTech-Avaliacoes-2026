
function CalcularIMC() {

    // Receber os dados
    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validar os campos
    if (nome.length < 2 || 
        document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === "" ||
        peso <= 0 || altura <= 0) {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular o IMC
    const imc = peso / (altura * altura);

    // Classificar o IMC
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } 
    else if (imc < 25) {
        classificacao = "Peso adequado";
    } 
    else if (imc < 30) {
        classificacao = "Sobrepeso";
    } 
    else {
        classificacao = "Obesidade";
    }

    // Exibir o resultado
    const resultado = document.getElementById("resultado");

    resultado.style.display = "block";

    resultado.innerHTML = `
        <h3>Resultado do IMC</h3>
        <p><strong>Paciente:</strong> ${nome}</p>
        <p><strong>Peso:</strong> ${peso} kg</p>
        <p><strong>Altura:</strong> ${altura} m</p>
        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
        <p><strong>Classificação:</strong> ${classificacao}</p>
    `;
}

// Limpar os campos
function LimparCampos() {

    document.getElementById("nome").value = "";
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    document.getElementById("resultado").style.display = "none";
}
