
function calcularIMC() {

    // Receber informações do paciente
    let nome = prompt("Digite o nome do paciente:");
    let peso = Number(prompt("Digite o peso em KG:"));
    let altura = Number(prompt("Digite a altura em metros:"));

    // Validar informações
    if (!nome || nome.trim() === "") {
        alert("Digite um nome válido!");
        return;
    }

    if (peso <= 0 || altura <= 0 || !Number.isFinite(peso) || !Number.isFinite(altura)) {
        alert("Digite um peso e uma altura válidos!");
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Classificar IMC
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso adequado";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    // Exibir resultado
    alert(
        "INFORMAÇÕES DO PACIENTE\n\n" +
        "Nome: " + nome +
        "\nPeso: " + peso + " kg" +
        "\nAltura: " + altura + " m" +
        "\nIMC: " + imc.toFixed(2) +
        "\nClassificação: " + classificacao
    );
}

// Executar função
calcularIMC();
