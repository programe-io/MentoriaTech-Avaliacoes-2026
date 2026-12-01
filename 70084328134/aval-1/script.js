
let nome = prompt("Digite o nome do paciente:");

let peso = Number(prompt("Digite o peso do paciente em KG:"));

let altura = Number(prompt("Digite a altura do paciente em metros:"));

// Validar os dados
if (!nome || nome.trim() === "") {
    alert("Digite um nome válido!");
} 
else if (peso <= 0 || altura <= 0 || isNaN(peso) || isNaN(altura)) {
    alert("Peso ou altura inválidos!");
} 
else {

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Classificação do IMC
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

    // Exibir resultado
    alert(
        "===== RESULTADO DO IMC =====\n\n" +
        "Paciente: " + nome + "\n" +
        "Peso: " + peso + " kg\n" +
        "Altura: " + altura + " m\n" +
        "IMC: " + imc.toFixed(2) + "\n" +
        "Classificação: " + classificacao
    );
}
