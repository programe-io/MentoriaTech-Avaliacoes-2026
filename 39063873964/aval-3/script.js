
'use strict';

// Armazenamento dos pacientes
const CHAVE_PESSOAS = 'pessoas';

let codigo = 0;
let pessoas = carregarPessoas();

// Referências HTML
const formPessoa = document.getElementById('form-pessoa');
const inputNome = document.getElementById('nome');
const inputIdade = document.getElementById('idade');
const inputAltura = document.getElementById('altura');
const inputPeso = document.getElementById('peso');

const tabelaPessoas = document.getElementById('tabela-pessoas');
const mensagemDeErro = document.getElementById('erro');

// Gera código
function gerarCodigo() {
    codigo++;
    return codigo;
}

// Formata números
function formatar(valor, casas) {
    return Number(valor).toLocaleString('pt-BR', {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

// Calcula IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classifica IMC
function classificarIMC(imc) {

    if (imc < 18.5) {
        return {
            texto: 'Abaixo do peso',
            classe: 'abaixo'
        };
    }

    if (imc < 25) {
        return {
            texto: 'Peso normal',
            classe: 'normal'
        };
    }

    if (imc < 30) {
        return {
            texto: 'Sobrepeso',
            classe: 'sobrepeso'
        };
    }

    if (imc < 35) {
        return {
            texto: 'Obesidade grau I',
            classe: 'obesidade'
        };
    }

    if (imc < 40) {
        return {
            texto: 'Obesidade grau II',
            classe: 'obesidade'
        };
    }

    return {
        texto: 'Obesidade grau III',
        classe: 'obesidade'
    };
}

// Lê formulário
function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

// Valida dados
function validarDados(dados) {

    if (dados.nome.length < 2) {
        return 'Informe um nome com pelo menos duas letras.';
    }

    if (!Number.isInteger(dados.idade) ||
        dados.idade < 1 || dados.idade > 120) {
        return 'A idade deve estar entre 1 e 120.';
    }

    if (!Number.isFinite(dados.altura) ||
        dados.altura < 0.5 || dados.altura > 2.5) {
        return 'Altura inválida.';
    }

    if (!Number.isFinite(dados.peso) ||
        dados.peso < 2 || dados.peso > 500) {
        return 'Peso inválido.';
    }

    return '';
}

// Mostrar erro
function mostrarErro(mensagem) {
    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.hidden = false;
}

// Limpar erro
function limparErro() {
    mensagemDeErro.textContent = '';
    mensagemDeErro.hidden = true;
}

// Adicionar paciente
function adicionarPessoa(dados) {

    pessoas.push({
        id: gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    });
}

// Salvar no localStorage
function salvar() {
    localStorage.setItem(
        CHAVE_PESSOAS,
        JSON.stringify(pessoas)
    );
}

// Carregar pacientes
function carregarPessoas() {

    try {
        const dados = localStorage.getItem(CHAVE_PESSOAS);

        if (dados === null) {
            return [];
        }

        const lista = JSON.parse(dados);

        return Array.isArray(lista) ? lista : [];

    } catch (erro) {
        console.error(erro);
        return [];
    }
}

// Ajustar contador
function ajustarContador() {

    let maior = 0;

    pessoas.forEach((pessoa) => {
        if (pessoa.id > maior) {
            maior = pessoa.id;
        }
    });

    codigo = maior;
}

// Criar célula
function criarCelula(conteudo) {

    const td = document.createElement('td');

    td.textContent = conteudo;

    return td;
}

// Criar linha
function criarLinha(pessoa) {

    const linha = document.createElement('tr');

    const imc = calcularIMC(
        pessoa.peso,
        pessoa.altura
    );

    const classificacao = classificarIMC(imc);

    linha.appendChild(criarCelula(pessoa.nome));
    linha.appendChild(criarCelula(pessoa.idade));
    linha.appendChild(
        criarCelula(formatar(pessoa.altura, 2) + ' m')
    );
    linha.appendChild(
        criarCelula(formatar(pessoa.peso, 1) + ' kg')
    );
    linha.appendChild(
        criarCelula(formatar(imc, 1))
    );

    const tdClassificacao = document.createElement('td');

    const selo = document.createElement('span');

    selo.classList.add('selo', classificacao.classe);

    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);

    linha.appendChild(tdClassificacao);

    // Botão apagar
    const tdAcoes = document.createElement('td');

    const botaoApagar = document.createElement('button');

    botaoApagar.textContent = 'Apagar';
    botaoApagar.className = 'btn-apagar';
    botaoApagar.type = 'button';

    botaoApagar.addEventListener('click', () => {
        apagarPessoa(pessoa.id);
    });

    tdAcoes.appendChild(botaoApagar);

    linha.appendChild(tdAcoes);

    return linha;
}

// Renderizar tabela
function render() {

    tabelaPessoas.innerHTML = '';

    if (pessoas.length === 0) {

        const linha = document.createElement('tr');

        const celula = document.createElement('td');

        celula.colSpan = 7;
        celula.className = 'vazio';
        celula.textContent = 'Nenhuma pessoa cadastrada ainda.';

        linha.appendChild(celula);

        tabelaPessoas.appendChild(linha);

    } else {

        pessoas.forEach((pessoa) => {

            const linha = criarLinha(pessoa);

            tabelaPessoas.appendChild(linha);

        });
    }
}

// Apagar paciente
function apagarPessoa(id) {

    pessoas = pessoas.filter(
        pessoa => pessoa.id !== id
    );

    salvar();

    render();
}

// Evento do formulário
formPessoa.addEventListener('submit', (evento) => {

    evento.preventDefault();

    limparErro();

    const dados = lerFormulario();

    const erro = validarDados(dados);

    if (erro !== '') {

        mostrarErro(erro);

        return;
    }

    adicionarPessoa(dados);

    salvar();

    formPessoa.reset();

    inputNome.focus();

    render();
});

// Inicialização
ajustarContador();

render();
li