
// FUNÇÃO PARA CALCULAR O IMC
function calcularIMC() {

    // Receber dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    // Validar os dados
    if (nome === "") {
        alert("Digite o nome do paciente!");
        return;
    }

    if (peso <= 0 || !Number.isFinite(peso)) {
        alert("Digite um peso válido!");
        return;
    }

    if (altura <= 0 || !Number.isFinite(altura)) {
        alert("Digite uma altura válida!");
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Classificar o IMC
    let classificacao = "";
    let classeCSS = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classeCSS = "alerta";
    }

    else if (imc < 25) {
        classificacao = "Peso normal";
        classeCSS = "normal";
    }

    else if (imc < 30) {
        classificacao = "Sobrepeso";
        classeCSS = "alerta";
    }

    else if (imc < 35) {
        classificacao = "Obesidade grau I";
        classeCSS = "alerta";
    }

    else if (imc < 40) {
        classificacao = "Obesidade grau II";
        classeCSS = "alerta";
    }

    else {
        classificacao = "Obesidade grau III";
        classeCSS = "alerta";
    }

    // Exibir resultado
    document.getElementById("resultado").innerHTML = `
        <h2>Resultado do Paciente</h2>

        <p><strong>Nome:</strong> ${nome}</p>

        <p><strong>Peso:</strong> ${peso} kg</p>

        <p><strong>Altura:</strong> ${altura} m</p>

        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>

        <p class="${classeCSS}">
            Classificação: ${classificacao}
        </p>
    `;

}
