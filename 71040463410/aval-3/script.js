function calcularIMC() {

    // Receber o nome do paciente
    let nome = document.getElementById("nome").value.trim();

    // Receber peso e altura
    let peso = parseFloat(
        document.getElementById("peso").value
    );

    let altura = parseFloat(
        document.getElementById("altura").value
    );

    // Verificar se os dados são válidos
    if (
        nome === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Classificar o IMC
    let classificacao = "";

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
        classificacao = "Obesidade Grau I";
    }
    else if (imc < 40) {
        classificacao = "Obesidade Grau II";
    }
    else {
        classificacao = "Obesidade Grau III";
    }

    // Exibir as informações do paciente
    let resultado = document.getElementById("resultado");

    resultado.style.display = "block";
    resultado.replaceChildren();

    let titulo = document.createElement("h3");
    titulo.textContent = "Resultado do Paciente";

    let paciente = document.createElement("p");
    paciente.textContent = "Nome: " + nome;

    let valorIMC = document.createElement("p");
    valorIMC.textContent = "IMC: " + imc.toFixed(2);

    let categoria = document.createElement("p");
    categoria.textContent =
        "Classificação: " + classificacao;

    resultado.append(titulo, paciente, valorIMC, categoria);
}