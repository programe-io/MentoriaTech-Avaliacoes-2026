
// Receber informações do paciente
let nome = prompt("Digite o nome do paciente:");
let peso = Number(prompt("Digite o peso do paciente (kg):"));
let altura = Number(prompt("Digite a altura do paciente (m):"));

// Verificar se os dados são válidos
if (
    nome.trim() === "" ||
    !Number.isFinite(peso) || peso <= 0 ||
    !Number.isFinite(altura) || altura <= 0
) {
    alert("Erro! Informe dados válidos.");

} else {

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Verificar a classificação do IMC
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

    // Exibir informações do paciente
    alert(
        "===== RESULTADO DO IMC =====\n\n" +
        "Paciente: " + nome + "\n" +
        "Peso: " + peso + " kg\n" +
        "Altura: " + altura + " m\n" +
        "IMC: " + imc.toFixed(2) + "\n" +
        "Classificação: " + classificacao
    );
}
