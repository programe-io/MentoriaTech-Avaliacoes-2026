
function calcularIMC() {

    // Receber os dados do paciente
    let nome = prompt("Digite o nome do paciente:");
    let peso = Number(prompt("Digite o peso em kg:"));
    let altura = Number(prompt("Digite a altura em metros:"));

    // Validar os dados
    if (!nome || nome.trim() === "") {
        alert("Digite um nome válido!");
        return;
    }

    if (peso <= 0 || altura <= 0 || !Number.isFinite(peso) || !Number.isFinite(altura)) {
        alert("Peso ou altura inválidos!");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Classificar o IMC
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    // Exibir os resultados
    alert(
        "DADOS DO PACIENTE\n\n" +
        "Nome: " + nome + "\n" +
        "Peso: " + peso + " kg\n" +
        "Altura: " + altura + " m\n" +
        "IMC: " + imc.toFixed(2) + "\n" +
        "Classificação: " + classificacao
    );
}

// Executar o programa
calcularIMC();
