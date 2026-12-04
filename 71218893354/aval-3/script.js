
function calcularIMC() {

    // Capturar os valores dos campos
    const peso = parseFloat(
        document.getElementById("peso").value
    );

    const altura = parseFloat(
        document.getElementById("altura").value
    );

    const resultado = document.getElementById("resultado");

    // Validar os dados
    if (
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        resultado.innerHTML = `
            <h2>Dados inválidos!</h2>
            <p>Informe um peso e uma altura válidos.</p>
        `;
        return;
    }

    // Calcular o IMC
    const imc = peso / (altura * altura);

    // Classificar o IMC
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Baixo peso";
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
    resultado.innerHTML = `
        <h2>Seu resultado</h2>

        <div class="valor-imc">
            ${imc.toFixed(2).replace(".", ",")}
        </div>

        <h3>${classificacao}</h3>

        <p>Seu IMC foi calculado com sucesso!</p>

        <button onclick="limparCampos()">
            Novo cálculo
        </button>
    `;
}

// Limpar os campos
function limparCampos() {

    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    document.getElementById("resultado").innerHTML = `
        <h2>Seu resultado aparecerá aqui</h2>
        <p>Informe seu peso e sua altura.</p>
    `;
}
