
const formulario = document.getElementById("formAnamnese");
const botaoCalcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

// Cálculo do IMC
botaoCalcular.addEventListener("click", function() {

    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (peso <= 0 || altura <= 0) {
        resultado.textContent = "Informe um peso e uma altura válidos.";
        return;
    }

    const imc = peso / (altura * altura);

    resultado.textContent = "IMC calculado: " + imc.toFixed(2);
});

// Salvar ficha
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const paciente = {
        nome: document.getElementById("nome").value,
        idade: document.getElementById("idade").value,
        telefone: document.getElementById("telefone").value,
        nascimento: document.getElementById("nascimento").value,
        sexo: document.getElementById("sexo").value,
        doencas: document.getElementById("doencas").value,
        alergias: document.getElementById("alergias").value,
        medicamentos: document.getElementById("medicamentos").value,
        historico: document.getElementById("historico").value,
        peso: document.getElementById("peso").value,
        altura: document.getElementById("altura").value,
        observacoes: document.getElementById("observacoes").value
    };

    console.log("Ficha cadastrada:", paciente);

    alert("Ficha de anamnese cadastrada com sucesso!");

});

// Limpar resultado ao resetar
formulario.addEventListener("reset", function() {
    resultado.textContent = "Seu IMC aparecerá aqui.";
});
