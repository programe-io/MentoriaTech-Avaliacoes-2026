
function calcularIMC() {

    // Receber os dados
    let nome = document.getElementById("nome").value.trim();
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    // Validar informações
    if (
        nome === "" ||
        document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === "" ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Classificar o IMC (referência adulta)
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
    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>

        <p><strong>Nome:</strong> ${nome}</p>

        <p><strong>Peso:</strong> ${peso} kg</p>

        <p><strong>Altura:</strong> ${altura} m</p>

        <p>Seu IMC é:</p>

        <div class="valor-imc">
            ${imc.toFixed(2)}
        </div>

        <p class="classificacao">
            Classificação: ${classificacao}
        </p>

        <p>O cálculo foi realizado com sucesso!</p>
    `;
}

// Limpar informações
function limparDados() {

    document.getElementById("nome").value = "";
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    document.getElementById("resultado").innerHTML = `
        <h2>Resultado do Paciente</h2>
        <p>Preencha os dados para calcular o IMC.</p>
    `;
}
