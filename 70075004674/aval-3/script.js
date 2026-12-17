const pacientes = [];

const formImc = document.getElementById('form-imc');
const mensagemErro = document.getElementById('mensagem-erro');
const resultadoCard = document.getElementById('resultado-card');
const tabelaPacientes = document.getElementById('tabela-pacientes');
const mensagemVazia = document.getElementById('mensagem-vazia');

// Calcula o IMC: peso / (altura * altura)
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Retorna classificação e classe CSS correspondente
function classificarIMC(imc) {
    if (imc < 18.5) {
        return { texto: 'Abaixo do peso', classe: 'baixo-peso' };
    } else if (imc < 25) {
        return { texto: 'Peso normal', classe: 'peso-normal' };
    } else if (imc < 30) {
        return { texto: 'Sobrepeso', classe: 'sobrepeso' };
    } else if (imc < 35) {
        return { texto: 'Obesidade grau I', classe: 'obesidade' };
    } else if (imc < 40) {
        return { texto: 'Obesidade grau II', classe: 'obesidade' };
    } else {
        return { texto: 'Obesidade grau III', classe: 'obesidade' };
    }
}

// Exibe o destaque das informações do paciente atual
function exibirInformacoesPaciente(paciente) {
    resultadoCard.classList.remove('oculto');

    document.getElementById('res-nome').textContent = paciente.nome;
    document.getElementById('res-peso').textContent = `${paciente.peso.toFixed(1)} kg`;
    document.getElementById('res-altura').textContent = `${paciente.altura.toFixed(2)} m`;
    document.getElementById('res-imc').textContent = paciente.imc.toFixed(2);

    const badge = document.getElementById('res-classificacao');
    badge.textContent = paciente.classificacao.texto;
    badge.className = `badge ${paciente.classificacao.classe}`;
}

// Atualiza a tabela com todos os pacientes cadastrados
function atualizarTabela() {
    tabelaPacientes.innerHTML = '';

    if (pacientes.length === 0) {
        mensagemVazia.style.display = 'block';
        return;
    }

    mensagemVazia.style.display = 'none';

    pacientes.forEach(paciente => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${paciente.nome}</td>
            <td>${paciente.peso.toFixed(1)} kg</td>
            <td>${paciente.altura.toFixed(2)} m</td>
            <td>${paciente.imc.toFixed(2)}</td>
            <td><span class="badge ${paciente.classificacao.classe}">${paciente.classificacao.texto}</span></td>
        `;
        tabelaPacientes.appendChild(linha);
    });
}

// Evento de envio do formulário
formImc.addEventListener('submit', function (event) {
    event.preventDefault();
    mensagemErro.textContent = '';

    const nome = document.getElementById('nome').value.trim();
    const peso = parseFloat(document.getElementById('peso').value.replace(',', '.'));
    const altura = parseFloat(document.getElementById('altura').value.replace(',', '.'));

    if (!nome) {
        mensagemErro.textContent = 'Por favor, informe o nome do paciente.';
        return;
    }

    if (isNaN(peso) || peso <= 0 || isNaN(altura) || altura <= 0) {
        mensagemErro.textContent = 'Por favor, informe valores válidos de peso e altura.';
        return;
    }

    const imc = calcularIMC(peso, altura);
    const classificacao = classificarIMC(imc);

    const paciente = {
        nome,
        peso,
        altura,
        imc,
        classificacao
    };

    pacientes.push(paciente);
    exibirInformacoesPaciente(paciente);
    atualizarTabela();
    formImc.reset();
});