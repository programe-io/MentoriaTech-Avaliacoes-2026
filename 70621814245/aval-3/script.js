
function calcularIMC() {

    // Receber informações do paciente
    let nome = prompt("Digite o nome do paciente:");

    let peso = Number(prompt("Digite o peso do paciente em kg:"));

    let altura = Number(prompt("Digite a altura do paciente em metros:"));

    // Validar informações
    if (!nome || nome.trim() === "") {
        alert("Digite o nome do paciente!");
        return;
    }

    if (peso <= 0 || altura <= 0 || !Number.isFinite(peso) || !Number.isFinite(altura)) {
        alert("Peso e altura devem ser valores válidos!");
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Classificação do IMC para adultos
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

    // Exibir informações
    alert(
        "RESULTADO DO PACIENTE\n\n" +
        "Nome: " + nome + "\n" +
        "Peso: " + peso + " kg\n" +
        "Altura: " + altura + " m\n" +
        "IMC: " + imc.toFixed(2) + "\n" +
        "Classificação: " + classificacao
    );

}

// Executar o programa
calcularIMC();
