
const formulario = document.getElementById("form-anamnese");

const peso = document.getElementById("peso");
const altura = document.getElementById("altura");
const imc = document.getElementById("imc");

const mensagem = document.getElementById("mensagem");

// Calcular IMC automaticamente
function calcularIMC() {

    const valorPeso = Number(peso.value);
    const valorAltura = Number(altura.value);

    if (valorPeso > 0 && valorAltura > 0) {

        const resultado = valorPeso / (valorAltura * valorAltura);

        imc.value = resultado.toFixed(2);

    } else {
        imc.value = "";
    }
}

peso.addEventListener("input", calcularIMC);
altura.addEventListener("input", calcularIMC);

// Salvar ficha
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const dados = {

        nome: document.getElementById("nome").value,
        nascimento: document.getElementById("nascimento").value,
        cpf: document.getElementById("cpf").value,
        telefone: document.getElementById("telefone").value,
        sexo: document.getElementById("sexo").value,
        profissao: document.getElementById("profissao").value,

        queixa: document.getElementById("queixa").value,
        hda: document.getElementById("hda").value,

        doenca: document.querySelector(
            'input[name="doenca"]:checked'
        )?.value || "",

        doencas: document.getElementById("doencas").value,
        cirurgias: document.getElementById("cirurgias").value,
        alergias: document.getElementById("alergias").value,
        medicamentos: document.getElementById("medicamentos").value,

        familia: document.getElementById("familia").value,

        atividade: document.getElementById("atividade").value,
        fuma: document.getElementById("fuma").value,
        alcool: document.getElementById("alcool").value,
        sono: document.getElementById("sono").value,

        pressao: document.getElementById("pressao").value,
        fc: document.getElementById("fc").value,
        temperatura: document.getElementById("temperatura").value,
        peso: document.getElementById("peso").value,
        altura: document.getElementById("altura").value,
        imc: document.getElementById("imc").value,

        observacoes: document.getElementById("observacoes").value,
        profissional: document.getElementById("profissional").value

    };

    // Exemplo didático: salvar no navegador
    const fichas = JSON.parse(
        localStorage.getItem("fichas") || "[]"
    );

    fichas.push(dados);

    localStorage.setItem(
        "fichas",
        JSON.stringify(fichas)
    );

    mensagem.textContent = "Ficha salva com sucesso!";

});

// Limpar mensagem ao resetar
formulario.addEventListener("reset", function() {
    mensagem.textContent = "";

    setTimeout(() => {
        imc.value = "";
    }, 0);
});
