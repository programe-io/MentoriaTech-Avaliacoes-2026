document.getElementById('imc-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultadoDiv = document.getElementById('resultado');

    // Validação básica
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        exibirResultado('Por favor, insira valores válidos maiores que zero.', 'obesidade');
        return;
    }

    // Cálculo do IMC
    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(2).replace('.', ',');

    // Classificação segundo a OMS
    let classificacao = '';
    let classeCss = '';

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
        classeCss = 'baixo-peso';
    } else if (imc < 24.9) {
        classificacao = 'Peso normal';
        classeCss = 'peso-normal';
    } else if (imc < 29.9) {
        classificacao = 'Sobrepeso';
        classeCss = 'sobrepeso';
    } else if (imc < 34.9) {
        classificacao = 'Obesidade Grau I';
        classeCss = 'obesidade';
    } else if (imc < 39.9) {
        classificacao = 'Obesidade Grau II';
        classeCss = 'obesidade';
    } else {
        classificacao = 'Obesidade Grau III';
        classeCss = 'obesidade';
    }

    const mensagem = `Seu IMC é <strong>${imcFormatado}</strong><br>Classificação: <strong>${classificacao}</strong>`;
    exibirResultado(mensagem, classeCss);
});

function exibirResultado(mensagem, classeCss) {
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = mensagem;
    
    // Reseta classes anteriores e aplica a nova
    resultadoDiv.className = `resultado ${classeCss}`;
}