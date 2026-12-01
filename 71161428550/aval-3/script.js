// Lista em memória para armazenar o histórico de avaliações
let registrosIMC = [];

// Referências do DOM
const formImc = document.getElementById('form-imc');
const painelResultado = document.getElementById('painel-resultado');
const detalhesResultado = document.getElementById('detalhes-resultado');
const tabelaPacientes = document.getElementById('tabela-pacientes');
const mensagemVazia = document.getElementById('mensagem-vazia');

// 1. CALCULAR O IMC: Peso / (Altura * Altura)
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// 2. CLASSIFICAR E GERAR INFORMAÇÕES SOBRE O IMC (Tabela OMS)
function obterInformacoesIMC(imc) {
    if (imc < 18.5) {
        return {
            classificacao: 'Abaixo do peso',
            classeCss: 'cat-abaixo',
            orientacao: 'Atenção nutricional recomendada para ganho de massa saudável.'
        };
    } else if (imc < 25) {
        return {
            classificacao: 'Peso normal (Eutrófico)',
            classeCss: 'cat-normal',
            orientacao: 'Faixa ideal. Manter hábitos equilibrados e atividade física regular.'
        };
    } else if (imc < 30) {
        return {
            classificacao: 'Sobrepeso',
            classeCss: 'cat-sobrepeso',
            orientacao: 'Atenção preventiva. Reeducação alimentar e exercícios são recomendados.'
        };
    } else if (imc < 35) {
        return {
            classificacao: 'Obesidade Grau I',
            classeCss: 'cat-obesidade1',
            orientacao: 'Risco moderado. Recomenda-se acompanhamento médico e nutricional.'
        };
    } else if (imc < 40) {
        return {
            classificacao: 'Obesidade Grau II',
            classeCss: 'cat-obesidade2',
            orientacao: 'Risco elevado. Necessário acompanhamento multidisciplinar.'
        };
    } else {
        return {
            classificacao: 'Obesidade Grau III',
            classeCss: 'cat-obesidade3',
            orientacao: 'Risco muito elevado. Avaliação médica especializada prioritária.'
        };
    }
}

// 3. EXIBIR O RESULTADO EM DESTAQUE DO PACIENTE ATUAL
function exibirPainelDestaque(registro) {
    painelResultado.classList.remove('oculto');

    detalhesResultado.innerHTML = `
        <div class="resumo-grid">
            <div>
                <p><strong>Paciente:</strong> ${registro.nome}</p>
                <p><strong>Medidas:</strong> ${registro.peso.toFixed(1)} kg | ${registro.altura.toFixed(2)} m</p>
                <p style="margin-top: 0.5rem;"><strong>Orientação:</strong> ${registro.orientacao}</p>
            </div>
            <div style="text-align: right;">
                <div class="imc-valor-grande">${registro.imc.toFixed(2)}</div>
                <span class="badge ${registro.classeCss}">${registro.classificacao}</span>
            </div>
        </div>
    `;
}

// 4. ATUALIZAR A TABELA DE HISTÓRICO
function renderizarHistorico() {
    tabelaPacientes.innerHTML = '';

    if (registrosIMC.length === 0) {
        mensagemVazia.style.display = 'block';
        return;
    }

    mensagemVazia.style.display = 'none';

    registrosIMC.forEach((item) => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td><strong>${item.nome}</strong></td>
            <td>${item.peso.toFixed(1)} kg</td>
            <td>${item.altura.toFixed(2)} m</td>
            <td><strong>${item.imc.toFixed(2)}</strong></td>
            <td><span class="badge ${item.classeCss}">${item.classificacao}</span></td>
            <td>${item.orientacao}</td>
        `;

        tabelaPacientes.appendChild(tr);
    });
}

// 5. PROCESSAR O FORMULÁRIO
function processarAvaliacao(evento) {
    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

    // Validação de segurança
    if (nome.length < 2 || isNaN(peso) || peso <= 0 || isNaN(altura) || altura <= 0) {
        alert('Por favor, preencha todos os dados corretamente (peso e altura maiores que zero).');
        return;
    }

    // Tratamento caso o usuário digite a altura em centímetros (ex: 175 em vez de 1.75)
    const alturaEmMetros = altura > 3 ? altura / 100 : altura;

    const valorImc = calcularIMC(peso, alturaEmMetros);
    const infoImc = obterInformacoesIMC(valorImc);

    const novoRegistro = {
        nome,
        peso,
        altura: alturaEmMetros,
        imc: valorImc,
        classificacao: infoImc.classificacao,
        classeCss: infoImc.classeCss,
        orientacao: infoImc.orientacao
    };

    // Adiciona no início da lista para os mais recentes aparecerem primeiro
    registrosIMC.unshift(novoRegistro);

    exibirPainelDestaque(novoRegistro);
    renderizarHistorico();
    formImc.reset();
}

// Inicialização
formImc.addEventListener('submit', processarAvaliacao);
document.addEventListener('DOMContentLoaded', renderizarHistorico);