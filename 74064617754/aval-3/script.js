// ==========================================
// VARIÁVEIS GLOBAIS E REFERÊNCIAS DO DOM
// ==========================================
let contadorCodigo = 0;
let pessoas = [];

const tabelaPessoas = document.getElementById('tabela-pessoas');
const formPessoa = document.getElementById('form-pessoa');
const btnCancelar = document.getElementById('btn-cancelar');
const msgErro = document.getElementById('erro');

// ==========================================
// GERAÇÃO DE IDENTIFICADOR E RENDERIZAÇÃO
// ==========================================
function gerarCodigo() {
    return ++contadorCodigo;
}

function criarCelula(conteudo, isHTML = false) {
    const td = document.createElement('td');
    if (isHTML) {
        td.innerHTML = conteudo;
    } else {
        td.textContent = conteudo;
    }
    return td;
}

function criarLinha(pessoa) {
    const tr = document.createElement('tr');
    tr.dataset.id = pessoa.id;

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(`${pessoa.idade} anos`));
    tr.appendChild(criarCelula(`${formatar(pessoa.altura, 2)} m`));
    tr.appendChild(criarCelula(`${formatar(pessoa.peso, 1)} kg`));
    tr.appendChild(criarCelula(formatar(imc, 2)));
    tr.appendChild(criarCelula(`<span class="badge ${classificacao.classe}">${classificacao.texto}</span>`, true));

    // Coluna de ações
    const tdAcoes = document.createElement('td');
    const btnExcluir = document.createElement('button');
    btnExcluir.textContent = 'Excluir';
    btnExcluir.className = 'btn-excluir';
    btnExcluir.onclick = () => removerPessoa(pessoa.id);
    
    tdAcoes.appendChild(btnExcluir);
    tr.appendChild(tdAcoes);

    return tr;
}

function render() {
    tabelaPessoas.innerHTML = '';

    if (pessoas.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 7;
        td.className = 'vazio';
        td.textContent = 'Nenhuma pessoa cadastrada ainda';
        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);
        return;
    }

    pessoas.forEach((pessoa) => {
        const linha = criarLinha(pessoa);
        tabelaPessoas.appendChild(linha);
    });
}

// ==========================================
// INÍCIO - FUNÇÕES DE REGRA DE NEGÓCIO
// ==========================================
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) {
        return { texto: 'Abaixo do peso', classe: 'abaixo' };
    } else if (imc < 25) {
        return { texto: 'Peso normal', classe: 'normal' };
    } else if (imc < 30) {
        return { texto: 'Sobrepeso', classe: 'sobrepeso' };
    } else if (imc < 35) {
        return { texto: 'Obesidade Grau I', classe: 'obesidade1' };
    } else if (imc < 40) {
        return { texto: 'Obesidade Grau II', classe: 'obesidade2' };
    } else {
        return { texto: 'Obesidade Grau III', classe: 'obesidade3' };
    }
}

function formatar(valor, casasDecimais) {
    return valor.toLocaleString('pt-BR', {
        minimumFractionDigits: casasDecimais,
        maximumFractionDigits: casasDecimais
    });
}
// ==========================================
// FIM - FUNÇÕES DE REGRA DE NEGÓCIO
// ==========================================

// ==========================================
// EVENTOS DO FORMULÁRIO E AÇÕES
// ==========================================
formPessoa.addEventListener('submit', (event) => {
    event.preventDefault();
    msgErro.textContent = '';

    const nome = document.getElementById('nome').value.trim();
    const idade = parseInt(document.getElementById('idade').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const peso = parseFloat(document.getElementById('peso').value);

    if (!nome || isNaN(idade) || isNaN(altura) || isNaN(peso)) {
        msgErro.textContent = 'Por favor, preencha todos os campos corretamente.';
        return;
    }

    const novaPessoa = {
        id: gerarCodigo(),
        nome,
        idade,
        altura,
        peso
    };

    pessoas.push(novaPessoa);
    formPessoa.reset();
    render();
});

btnCancelar.addEventListener('click', () => {
    formPessoa.reset();
    msgErro.textContent = '';
});

function removerPessoa(id) {
    pessoas = pessoas.filter(pessoa => pessoa.id !== id);
    render();
}

// Chamada inicial da função render
render();