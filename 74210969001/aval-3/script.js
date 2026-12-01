const formulario = document.getElementById("formIMC");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados do paciente
    let nome = document.getElementById("nome").value;
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    // Converter altura de centímetros para metros
    altura = altura / 100;

    // Verificar os dados
    if (peso <= 0 || altura <= 0) {
        document.getElementById("mensagem").innerHTML =
            "Informe valores válidos de peso e altura.";
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Exibir o resultado
    document.getElementById("mensagem").innerHTML =
        "Paciente: " + nome +
        "<br>Seu IMC é: " + imc.toFixed(2) +
        "<br><br>O IMC é um indicador que deve ser interpretado considerando idade e outros fatores de saúde.";
});