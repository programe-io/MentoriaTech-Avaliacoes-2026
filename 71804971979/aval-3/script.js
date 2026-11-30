
function calcularIMC() {

    // Receber os dados do paciente
    let nome = prompt("Digite o nome do paciente:");
    let peso = parseFloat(prompt("Digite o peso em kg:"));
    let altura = parseFloat(prompt("Digite a altura em metros:"));

    // Verificar os dados
    if (!nome || isNaN(peso) || isNaN(altura) ||
        peso <= 0 || altura <= 0) {

        alert("Dados inválidos! Tente novamente.");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    let classificacao;
    let informacao;

    // Verificar a classificação do IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        informacao = "O paciente está abaixo do peso recomendado.";
    }
    else if (imc < 25) {
        classificacao = "Peso adequado";
        informacao = "O paciente está dentro da faixa de peso adequada.";
    }
    else if (imc < 30) {
        classificacao = "Sobrepeso";
        informacao = "O paciente apresenta sobrepeso.";
    }
    else if (imc < 35) {
        classificacao = "Obesidade Grau I";
        informacao = "O paciente apresenta obesidade grau I.";
    }
    else if (imc < 40) {
        classificacao = "Obesidade Grau II";
        informacao = "O paciente apresenta obesidade grau II.";
    }
    else {
        classificacao = "Obesidade Grau III";
        informacao = "O paciente apresenta obesidade grau III.";
    }

    // Exibir informações do paciente
    alert(
        "RESULTADO DO PACIENTE\n\n" +
        "Nome: " + nome + "\n" +
        "Peso: " + peso + " kg\n" +
        "Altura: " + altura + " m\n" +
        "IMC: " + imc.toFixed(2) + "\n" +
        "Classificação: " + classificacao + "\n\n" +
        "Informação: " + informacao
    );
}

// Executar a função
calcularIMC();
