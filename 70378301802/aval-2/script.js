const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");

const chavePessoas = "pessoas";

let pessoas = [];
let proximoId = 0;

// Função para ler os dados do formulário
function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

// Função para validar os dados
function validarDados(dados) {
    if (dados.nome.length < 2) {
        return "Informe o nome com no mínimo duas letras.";
    }

    if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
        return "A idade deve ser um número inteiro entre 1 e 120.";
    }

    if (dados.altura < 0.5 || dados.altura > 2.5) {
        return "A altura deve estar entre 0,5 e 2,5 metros.";
    }

    if (dados.peso < 2 || dados.peso > 500) {
        return "O peso deve estar entre 2 e 500 KG.";
    }

    return "";
}

// Função para mostrar erro
function mostrarErro(mensagem) {
    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.hidden = false;
}

// Função para limpar erro
function limparErro() {
    mensagemDeErro.hidden = true;
}

// Função para adicionar pessoa
function adicionarPessoa(dados) {
    proximoId++;

    const novaPessoa = {
        id: proximoId,
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    };

    pessoas.push(novaPessoa);
}

// Função para salvar pessoas no localStorage
function salvar() {
    localStorage.setItem(chavePessoas, JSON.stringify(pessoas));
}

// Função para carregar pessoas salvas
function carregarPessoas() {
    const dadosSalvos = localStorage.getItem(chavePessoas);

    if (!dadosSalvos) {
        return [];
    }

    try {
        const dados = JSON.parse(dadosSalvos);

        if (Array.isArray(dados)) {
            return dados;
        }

        return [];

    } catch (erro) {
        console.error("Erro ao carregar pessoas:", erro);
        return [];
    }
}

// Função para ajustar o contador de código
function ajustarContadorCodigo() {
    let maior = 0;

    pessoas.forEach((pessoa) => {
        if (pessoa.id > maior) {
            maior = pessoa.id;
        }
    });

    proximoId = maior;
}

// Evento de envio do formulário
formPessoa.addEventListener("submit", (e) => {
    e.preventDefault();

    const dados = lerFormulario();

    const erro = validarDados(dados);

    if (erro !== "") {
        mostrarErro(erro);
        return;
    }

    limparErro();

    adicionarPessoa(dados);

    salvar();

    formPessoa.reset();

    inputNome.focus();

    render();
});

// Carregamento inicial
pessoas = carregarPessoas();

ajustarContadorCodigo();

render();