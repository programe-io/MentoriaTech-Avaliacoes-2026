

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {

    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Peso normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else if (imc < 35) {
        return "Obesidade grau I";
    } else if (imc < 40) {
        return "Obesidade grau II";
    } else {
        return "Obesidade grau III";
    }
}

const formPaciente = document.getElementById("formPaciente");

formPaciente.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (nome.length < 2) {
        alert("Digite um nome válido!");
        return;
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        alert("Digite um peso válido!");
        return;
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        alert("Digite uma altura válida!");
        return;
    }

    const imc = calcularIMC(peso, altura);

    const faixa = classificarIMC(imc);

    document.getElementById("resNome").textContent = nome;
    document.getElementById("resPeso").textContent = peso;
    document.getElementById("resAltura").textContent = altura;
    document.getElementById("resIMC").textContent = imc.toFixed(2);

    document.getElementById("classificacao").textContent = faixa;

    document.getElementById("mensagem").textContent =
        "Paciente cadastrado com sucesso!";

    document.getElementById("resultado").hidden = false;

});
