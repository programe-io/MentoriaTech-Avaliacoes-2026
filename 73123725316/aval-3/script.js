
const formulario = document.getElementById("formIMC");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados
    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validar os dados
    if (nome.length < 2) {
        alert("Digite um nome válido!");
        return;
    }

    if (peso <= 0 || altura <= 0) {
        alert("Informe valores válidos para peso e altura!");
        return;
    }

    // Calcular o IMC
    const imc = peso / (altura * altura);

    // Exibir resultado
    document.getElementById("nomeResultado").textContent =
        "Paciente: " + nome;

    document.getElementById("valorIMC").textContent =
        imc.toFixed(2);

    // Informações sobre o resultado
    document.getElementById("mensagem").textContent =
        "O IMC calculado foi " + imc.toFixed(2) +
        ". Esse índice relaciona o peso com a altura. " +
        "Para crianças e adolescentes, a interpretação " +
        "precisa considerar a idade e o sexo, utilizando " +
        "curvas de crescimento. O resultado isolado não " +
        "é suficiente para avaliar a saúde.";

    // Mostrar a área de resultado
    document.getElementById("resultado").hidden = false;

    // Rolar até o resultado
    document.getElementById("resultado").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// Limpar o resultado quando limpar o formulário
formulario.addEventListener("reset", function() {

    document.getElementById("resultado").hidden = true;

});
