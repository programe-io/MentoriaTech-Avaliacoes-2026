
function calcularIMC() {
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    if (peso <= 0 || altura <= 0) {
        resultado.innerHTML = "Digite valores válidos!";
        return;
    }

    let imc = peso / (altura * altura);

    resultado.innerHTML = "Seu IMC é: " + imc.toFixed(2);
}
