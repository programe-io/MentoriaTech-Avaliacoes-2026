
function calcularIMC() {

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    // Verificar se os campos foram preenchidos
    if (
        nome === "" ||
        document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    // Validar peso e altura
    if (peso <= 0 || altura <= 0) {
        alert("Informe um peso e uma altura válidos!");
        return;
    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Classificar o IMC (referência para adultos)
    let classificacao = "";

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
    let resultado = document.getElementById("resultado");

    resultado.style.display = "block";

    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>

        <p><strong>Nome:</strong> ${nome}</p>

        <p><strong>Peso:</strong> ${peso} kg</p>

        <p><strong>Altura:</strong> ${altura} m</p>

        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>

        <p class="classificacao">
            ${classificacao}
        </p>
    `;
}


// LIMPAR CAMPOS
function limparCampos() {

    document.getElementById("nome").value = "";
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    document.getElementById("resultado").style.display = "none";

}
