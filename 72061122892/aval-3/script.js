function calcular() {
    const nome = document.getElementById('nome').value.trim();
    const idade = document.getElementById('idade').value;
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const divResultado = document.getElementById('resultado');

    if (!nome || !idade || isNaN(peso) || isNaN(altura) || altura <= 0) {
        alert("Por favor, preencha todos os campos corretamente!");
        return;
    }

    // Cálculo do IMC
    const imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade Grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade Grau II";
    } else {
        classificacao = "Obesidade Grau III";
    }

    // Formata o IMC no padrão brasileiro (com vírgula)
    const imcFormatado = imc.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    // Exibe o resultado na tela
    divResultado.style.display = "block";
    divResultado.innerHTML = `
        <strong>Paciente:</strong> ${nome} (${idade} anos)<br>
        <strong>IMC:</strong> ${imcFormatado}<br>
        <strong>Situação:</strong> ${classificacao}
    `;
}
