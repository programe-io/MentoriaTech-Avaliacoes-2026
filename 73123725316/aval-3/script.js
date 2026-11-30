
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados
    const nome = document.getElementById("nome").value.trim();
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    // Verificar os campos
    if (nome.length < 2) {
        alert("Digite o nome do paciente!");
        return;
    }

    if (isNaN(peso) || peso <= 0) {
        alert("Digite um peso válido!");
        return;
    }

    if (isNaN(altura) || altura <= 0) {
        alert("Digite uma altura válida!");
        return;
    }

    // Calcular o IMC
    const resultadoIMC = peso / (altura * altura);

    // Mostrar os resultados
    document.getElementById("paciente").textContent =
        "Paciente: " + nome;

    document.getElementById("imc").textContent =
        resultadoIMC.toFixed(2);

    document.getElementById("mensagem").textContent =
        "Cálculo realizado com sucesso! O resultado do IMC é " +
        resultadoIMC.toFixed(2) +
        ". Para interpretar esse valor em crianças e adolescentes, " +
        "é necessário considerar a idade e o sexo.";

});

// Botão limpar
document.getElementById("limpar").addEventListener("click", function() {

    formulario.reset();

    document.getElementById("paciente").textContent =
        "Paciente: -";

    document.getElementById("imc").textContent = "0.00";

    document.getElementById("mensagem").textContent =
        "Preencha os dados para realizar o cálculo.";

});
