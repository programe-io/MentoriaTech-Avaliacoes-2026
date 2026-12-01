
function calcularIMC() {

    // Receber o nome do paciente
    let nome = document.getElementById("nome").value;

    // Receber peso e altura
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    // Validar informações
    if (nome.trim() === "" || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        document.getElementById("resultado").innerHTML =
            "Preencha todos os campos corretamente!";
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Classificação do IMC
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

    // Exibir informações
    document.getElementById("resultado").innerHTML =
        "Paciente: " + nome +
        "<br> Peso: " + peso + " kg" +
        "<br> Altura: " + altura + " m" +
        "<br> IMC: " + imc.toFixed(2) +
        "<br> Classificação: " + classificacao;
}
