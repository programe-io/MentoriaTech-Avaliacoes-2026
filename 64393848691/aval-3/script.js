
// CAPTURAR O FORMULÁRIO
document.getElementById("formIMC").addEventListener("submit", function(event) {

    event.preventDefault();

    // RECEBER OS DADOS DO PACIENTE
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    // VALIDAR OS DADOS
    if (
        nome === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert("Por favor, informe dados válidos!");
        return;
    }

    // CALCULAR O IMC
    let imc = peso / (altura * altura);

    // IDENTIFICAR A CLASSIFICAÇÃO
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

    // EXIBIR OS RESULTADOS
    document.getElementById("resultadoNome").textContent = nome;

    document.getElementById("resultadoPeso").textContent = peso;

    document.getElementById("resultadoAltura").textContent = altura;

    document.getElementById("resultadoIMC").textContent = imc.toFixed(2);

    document.getElementById("classificacao").textContent = classificacao;

    // MOSTRAR A ÁREA DE RESULTADO
    document.getElementById("resultado").hidden = false;

});
