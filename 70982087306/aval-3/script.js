
function calcularIMC() {

    // Captura os valores digitados pelo usuário
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Elemento onde será exibido o resultado
    const resultado = document.getElementById("resultado");

    // Validação dos campos
    if (
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        resultado.innerHTML = "Preencha os campos corretamente!";
        resultado.className = "erro";
        return;
    }

    // Calcula o IMC
    const imc = peso / (altura * altura);

    let classificacao = "";
    let classe = "";

    // Verifica a classificação do IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classe = "abaixo";
    }
    else if (imc < 25) {
        classificacao = "Peso normal";
        classe = "normal";
    }
    else if (imc < 30) {
        classificacao = "Sobrepeso";
        classe = "acima";
    }
    else {
        classificacao = "Obesidade";
        classe = "obesidade";
    }

    // Exibe o resultado na tela
    resultado.className = classe;

    resultado.innerHTML = `
        Seu IMC é: ${imc.toFixed(2)} <br><br>
        Classificação: ${classificacao}
    `;
}
