
const formulario = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados do paciente
    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validar informações
    if (
        nome === "" ||
        !Number.isInteger(idade) ||
        idade < 1 ||
        idade > 120 ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        resultado.style.display = "block";
        resultado.innerHTML = "<p>Preencha todos os campos corretamente!</p>";
        return;
    }

    // Calcular IMC
    const imc = peso / (altura * altura);

    let classificacao = "";

    // Classificar o IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    }
    else if (imc < 25) {
        classificacao = "Peso adequado";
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
    resultado.style.display = "block";

    const nomeSeguro = document.createElement("span");
    nomeSeguro.textContent = nome;

    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>

        <p><strong>Nome:</strong> <span id="nomeResultado"></span></p>
        <p><strong>Idade:</strong> ${idade} anos</p>
        <p><strong>Peso:</strong> ${peso} kg</p>
        <p><strong>Altura:</strong> ${altura} m</p>
        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
        <p><strong>Classificação:</strong> ${classificacao}</p>
    `;

    document.getElementById("nomeResultado").textContent = nome;

});

// Limpar formulário e resultado
formulario.addEventListener("reset", function() {
    resultado.style.display = "none";
    resultado.innerHTML = "";
});
