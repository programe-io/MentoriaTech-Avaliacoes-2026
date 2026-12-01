JavaScript



function calcularIMC() {

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    if (peso <= 0 || altura <= 0) {
        alert("Digite seu peso e sua altura corretamente!");
        return;
    }

    let imc = peso / (altura * altura);

    let resultado = document.getElementById("imc");
    let classificacao = document.getElementById("classificacao");

    resultado.textContent = "Seu IMC é: " + imc.toFixed(2);

    if (imc < 18.5) {
        classificacao.textContent = "Abaixo do peso";
    }

    else if (imc < 25) {
        classificacao.textContent = "Peso normal";
    }

    else if (imc < 30) {
        classificacao.textContent = "Sobrepeso";
    }

    else if (imc < 35) {
        classificacao.textContent = "Obesidade grau I";
    }

    else if (imc < 40) {
        classificacao.textContent = "Obesidade grau II";
    }

    else {
        classificacao.textContent = "Obesidade grau III";
    }
}