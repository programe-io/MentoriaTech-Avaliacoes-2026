
// Função para calcular o IMC
function calcularIMC(nome, peso, altura) {

    // Validar nome
    if (nome.trim() === "") {
        console.log("Erro: Informe o nome do paciente!");
        return;
    }

    // Validar peso e altura
    if (peso <= 0 || altura <= 0) {
        console.log("Erro: Peso e altura devem ser maiores que zero!");
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    let classificacao = "";

    // Verificar classificação do IMC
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

    // Exibir informações do paciente
    console.log("===== RESULTADO DO IMC =====");
    console.log("Nome do paciente: " + nome);
    console.log("Peso: " + peso + " kg");
    console.log("Altura: " + altura + " m");
    console.log("IMC: " + imc.toFixed(2));
    console.log("Classificação: " + classificacao);

}

// ===== TESTE DO PROGRAMA =====

calcularIMC("João", 70, 1.75);
