
const formulario = document.getElementById("formularioIMC");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados do paciente
    const nome = document.getElementById("nome").value.trim();

    const peso = Number(
        document.getElementById("peso").value
    );

    const altura = Number(
        document.getElementById("altura").value
    );

    // Validar os dados
    if (nome.length < 2) {
        alert("Digite um nome válido.");
        return;
    }

    if (peso <= 0 || !Number.isFinite(peso)) {
        alert("Digite um peso válido.");
        return;
    }

    if (altura <= 0 || !Number.isFinite(altura)) {
        alert("Digite uma altura válida.");
        return;
    }

    // Calcular o IMC
    const imc = peso / (altura * altura);

    const imcFormatado = imc.toFixed(2);

    // Exibir os dados do paciente
    document.getElementById("resultadoNome").textContent = nome;

    document.getElementById("resultadoPeso").textContent = peso;

    document.getElementById("resultadoAltura").textContent = altura;

    document.getElementById("valorIMC").textContent = imcFormatado;

    document.getElementById("informacao").textContent =
        "Cálculo realizado com sucesso. O resultado é informativo e não representa, sozinho, um diagnóstico de saúde.";

    // Mostrar resultado
    document.getElementById("resultado").hidden = false;

});

// Limpar os campos para um novo cálculo
document.getElementById("limpar").addEventListener("click", function() {

    formulario.reset();

    document.getElementById("resultado").hidden = true;

    document.getElementById("nome").focus();

});
