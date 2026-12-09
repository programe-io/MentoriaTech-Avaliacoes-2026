
function calcularIMC() {

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    // Validar os dados
    if (nome === "") {
        alert("Digite o nome do paciente!");
        return;
    }

    if (!Number.isFinite(peso) || peso <= 0) {
        alert("Digite um peso válido!");
        return;
    }

    if (!Number.isFinite(altura) || altura <= 0) {
        alert("Digite uma altura válida!");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    let classificacao = "";

    // Verificar a classificação do IMC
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

    // Exibir as informações
    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>

        <strong>Nome:</strong> ${nome}<br>

        <strong>Peso:</strong> ${peso.toFixed(1)} kg<br>

        <strong>Altura:</strong> ${altura.toFixed(2)} m<br>

        <strong>IMC:</strong> ${imc.toFixed(2)}<br>

        <strong>Classificação:</strong> ${classificacao}
    `;

}
