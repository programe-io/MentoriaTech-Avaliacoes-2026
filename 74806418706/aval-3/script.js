const form = document.getElementById('form-imc');
const nomeInput = document.getElementById('nome');
const pesoInput = document.getElementById('peso');
const alturaInput = document.getElementById('altura');

const resultadoCard = document.getElementById('resultado');
const resNome = document.getElementById('res-nome');
const resValor = document.getElementById('res-valor');
const resClassificacao = document.getElementById('res-classificacao');
const resRecomendacao = document.getElementById('res-recomendacao');

function obterDiagnosticoIMC(imc) {
    if (imc < 18.5) {
        return {
            classificacao: 'Abaixo do peso',
            recomendacao: 'Atenção: O índice indica baixo peso. Recomenda-se avaliação nutricional para ganho de peso com saúde.',
            cor: '#eab308'
        };
    }

    if (imc < 25) {
        return {
            classificacao: 'Peso normal',
            recomendacao: 'Tudo certo: O peso está dentro da faixa considerada adequada. Mantenha alimentação equilibrada e rotina ativa.',
            cor: '#16a34a'
        };
    }

    if (imc < 30) {
        return {
            classificacao: 'Sobrepeso',
            recomendacao: 'Atenção: Há leve excesso de peso. Ajustes na alimentação e prática regular de exercícios ajudam no controle.',
            cor: '#f97316'
        };
    }

    if (imc < 35) {
        return {
            classificacao: 'Obesidade Grau I',
            recomendacao: 'Alerta: Risco moderado à saúde. Procure orientação médica e nutricional para acompanhamento.',
            cor: '#ef4444'
        };
    }

    if (imc < 40) {
        return {
            classificacao: 'Obesidade Grau II',
            recomendacao: 'Alerta: Risco elevado à saúde. É importante buscar acompanhamento médico especializado.',
            cor: '#dc2626'
        };
    }

    return {
        classificacao: 'Obesidade Grau III',
        recomendacao: 'Alerta crítico: Risco muito elevado para a saúde. Recomenda-se acompanhamento médico multidisciplinar.',
        cor: '#991b1b'
    };
}

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nome = nomeInput.value.trim();
    const peso = parseFloat(pesoInput.value);
    const altura = parseFloat(alturaInput.value);

    if (!nome || Number.isNaN(peso) || Number.isNaN(altura) || peso <= 0 || altura <= 0) {
        alert('Preencha o nome, peso e altura com valores válidos.');
        return;
    }

    const imc = peso / (altura * altura);
    const diagnostico = obterDiagnosticoIMC(imc);

    resultadoCard.style.display = 'block';
    resultadoCard.style.borderLeftColor = diagnostico.cor;

    resNome.textContent = `Paciente: ${nome}`;
    resValor.textContent = `IMC: ${imc.toFixed(2)} kg/m²`;
    resValor.style.color = diagnostico.cor;
    resClassificacao.innerHTML = `<strong>Classificação:</strong> ${diagnostico.classificacao}`;
    resRecomendacao.textContent = diagnostico.recomendacao;
});