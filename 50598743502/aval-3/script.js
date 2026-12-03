
function calcularIMC() {

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    // Validar os campos
    if (nome === "" || 
        document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0) {

        resultado.className = "erro";
        resultado.innerHTML = "Preencha todos os campos corretamente!";
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Classificar o IMC para adultos
    let classificacao = "";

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

    // Exibir o resultado
    resultado.className = "sucesso";

    resultado.innerHTML = `
        <h3>Resultado do Paciente</h3>

        <p>Nome: ${nome.replace(/[&<>"']/g, "")}</p>

        <p>Peso: ${peso.toFixed(1)} kg</p>

        <p>Altura: ${altura.toFixed(2)} m</p>

        <p>IMC: ${imc.toFixed(2)}</p>

        <p>Classificação: ${classificacao}</p>
    `;
}
