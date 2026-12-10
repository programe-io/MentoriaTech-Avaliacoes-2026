
function calcularIMC() {

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value;
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    // Validar os dados
    if (nome.trim() === "" ||
        document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === "" ||
        peso <= 0 || altura <= 0) {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Exibir o resultado
    let resultado = "";

    resultado += "<h2>Resultado do Paciente</h2>";
    resultado += "<p>Nome: " + nome + "</p>";
    resultado += "<p>Peso: " + peso + " kg</p>";
    resultado += "<p>Altura: " + altura + " m</p>";
    resultado += "<p>IMC: " + imc.toFixed(2) + "</p>";

    resultado += "<p>O IMC é um indicador geral e não determina sozinho o estado de saúde.</p>";

    document.getElementById("resultado").innerHTML = resultado;
}
