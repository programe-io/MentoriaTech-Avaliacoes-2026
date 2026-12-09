
// Selecionar o formulário
document.getElementById("formIMC").addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    // Validar os dados
    if (nome === "") {
        alert("Digite o nome do paciente!");
        return;
    }

    if (!Number.isFinite(peso) || peso <= 0) {
        alert("Digite um peso válido!");
        return;
    }

    if (!Number.isFinite(altura) || altura <= 0) {
        alert("Digite uma altura válida!");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Definir a classificação
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } 
    else if (imc < 25) {
        classificacao = "Peso normal";
    } 
    else if (imc < 30) {
        classificacao = "Sobrepeso";
    } 
    else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } 
    else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } 
    else {
        classificacao = "Obesidade grau III";
    }

    // Exibir resultado
    let resultado = document.getElementById("resultado");

    resultado.style.display = "block";

    resultado.innerHTML = `
        <h3>Resultado do Paciente</h3>

        <p><strong>Paciente:</strong> <span id="nomeResultado"></span></p>

        <p><strong>Peso:</strong> ${peso.toFixed(1)} kg</p>

        <p><strong>Altura:</strong> ${altura.toFixed(2)} m</p>

        <div class="valor-imc">
            ${imc.toFixed(2)}
        </div>

        <p>Seu Índice de Massa Corporal é:</p>

        <p class="classificacao">${classificacao}</p>
    `;

    document.getElementById("nomeResultado").textContent = nome;

});
