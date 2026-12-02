const formImc = document.getElementById('form-imc');
const cardResultado = document.getElementById('card-resultado');
const conteudoResultado = document.getElementById('conteudo-resultado');

// Função que classifica o IMC e retorna detalhes informativos
function obterInfoIMC(imc) {
    if (imc < 18.5) {
        return {
            classificacao: 'Abaixo do peso',
            classeCss: 'abaixo',
            descricao: 'O peso está abaixo do recomendado para a altura. Isso pode indicar carências nutricionais ou metabolismo acelerado. Recomenda-se avaliação nutricional.'
        };
    } else if (imc < 25) {
        return {
            classificacao: 'Peso normal (Eutrofia)',
            classeCss: 'normal',
            descricao: 'Parabéns! O peso está dentro da faixa considerada saudável pela Organização Mundial da Saúde (OMS), com menor risco para doenças metabólicas.'
        };
    } else if (imc < 30) {
        return {
            classificacao: 'Sobrepeso',
            classeCss: 'sobrepeso',
            descricao: 'Acima do peso ideal. Esta faixa serve como um sinal de alerta para revisar hábitos alimentares e praticar atividades físicas regularmente.'
        };
    } else if (imc < 35) {
        return {
            classificacao: 'Obesidade Grau I',
            classeCss: 'obesidade',
            descricao: 'Indica excesso de gordura corporal com risco moderado de desenvolver condições como hipertensão e diabetes. Acompanhamento médico é indicado.'
        };
    } else if (imc < 40) {
        return {
            classificacao: 'Obesidade Grau II (Severa)',
            classeCss: 'obesidade',
            descricao: 'Risco elevado para a saúde cardiovascular e metabólica. Recomenda-se acompanhamento multidisciplinar (médico e nutricionista).'
        };
    } else {
        return {
            classificacao: 'Obesidade Grau III (Mórbida)',
            classeCss: 'obesidade',
            descricao: 'Risco muito elevado de complicações graves de saúde. É fundamental buscar orientação médica especializada.'
        };
    }
}

formImc.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

    // Validação básica
    if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert('Por favor, preencha todos os campos com valores válidos.');
        return;
    }

    // Cálculo do IMC: peso / (altura * altura)
    const imc = peso / (altura * altura);
    const info = obterInfoIMC(imc);

    // Exibe o card de resultado e preenche as informações
    cardResultado.classList.remove('oculto');
    conteudoResultado.innerHTML = `
        <p><strong>Paciente:</strong> ${nome}</p>
        <p><strong>Dados informados:</strong> ${peso.toFixed(1)} kg | ${altura.toFixed(2)} m</p>
        <div class="destaque-imc">IMC: ${imc.toFixed(2)} kg/m²</div>
        <span class="faixa ${info.classeCss}">${info.classificacao}</span>
        <p class="info-texto">${info.descricao}</p>
    `;
});