
function calcular() {

    // Pegar os valores digitados
    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    // Verificar se os valores são válidos
    if (peso <= 0 || altura <= 0 || 
        !Number.isFinite(peso) || !Number.isFinite(altura)) {

        alert("Por favor, digite valores válidos!");
        return;
    }

    // Calcular o IMC
    let imc = peso / (altura * altura);

    // Definir a classificação adulta
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo da faixa de referência adulta";

    } else if (imc < 25) {
        classificacao = "Dentro da faixa de referência adulta";

    } else if (imc < 30) {
        classificacao = "Acima da faixa de referência adulta";

    } else {
        classificacao = "Faixa de obesidade na classificação adulta";
    }

    // Mostrar o resultado
    document.getElementById("resultado").innerHTML =
        "Seu IMC é: " + imc.toFixed(2) +
        "<br>Classificação: " + classificacao;
}
