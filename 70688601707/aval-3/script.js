
// Função para calcular o IMC
function calcularIMC() {

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    // Validar os dados
    if (nome === "" || peso <= 0 || altura <= 0 ||
        document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === "") {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    let classificacao = "";

    // Verificar a classificação do IMC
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
    document.getElementById("resultado").innerHTML = `
        <h2>Resultado do Paciente</h2>

        <strong>Nome:</strong> ${nome}<br>

        <strong>Peso:</strong> ${peso} kg<br>

        <strong>Altura:</strong> ${altura} m<br>

        <strong>IMC:</strong> ${imc.toFixed(2)}<br>

        <strong>Classificação:</strong> ${classificacao}
    `;

}
