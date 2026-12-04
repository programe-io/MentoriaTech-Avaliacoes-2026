
// 1. INTRODUÇÃO

// Lista de pessoas cadastradas
let pessoas = [];

// Contador para gerar IDs
let contador = 0;

// Chave utilizada no localStorage
const chavePessoas = "pessoas";


// 2. REFERÊNCIAS DO DOM

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const tabela = document.getElementById("tabela-pessoas");


// 3. FUNÇÃO DE FORMATAÇÃO

function formatar(valor, casas) {
    return Number(valor).toFixed(casas);
}


// 4. FUNÇÃO DE CALCULAR IMC

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}


// 5. FUNÇÃO DE CLASSIFICAR IMC

function classificarIMC(imc) {

    if (imc < 18.5) {
        return {
            texto: "Abaixo do peso",
            classe: "abaixo"
        };
    }

    if (imc < 25) {
        return {
            texto: "Peso normal",
            classe: "normal"
        };
    }

    if (imc < 30) {
        return {
            texto: "Sobrepeso",
            classe: "sobrepeso"
        };
    }

    if (imc < 35) {
        return {
            texto: "Obesidade grau I",
            classe: "obesidade"
        };
    }

    if (imc < 40) {
        return {
            texto: "Obesidade grau II",
            classe: "obesidade"
        };
    }

    return {
        texto: "Obesidade grau III",
        classe: "obesidade"
    };
}


// 6. CRIAR LINHA DA TABELA

function criarLinha(pessoa) {

    const tr = document.createElement("tr");

    const imc = calcularIMC(pessoa.peso, pessoa.altura);

    const classificacao = classificarIMC(imc);

    // Nome
    const tdNome = document.createElement("td");
    tdNome.textContent = pessoa.nome;

    // Idade
    const tdIdade = document.createElement("td");
    tdIdade.textContent = pessoa.idade;

    // Altura
    const tdAltura = document.createElement("td");
    tdAltura.textContent = formatar(pessoa.altura, 2) + " m";

    // Peso
    const tdPeso = document.createElement("td");
    tdPeso.textContent = formatar(pessoa.peso, 1) + " KG";

    // IMC
    const tdIMC = document.createElement("td");
    tdIMC.textContent = formatar(imc, 1);

    // Classificação
    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);

    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);

    // Botão excluir
    const tdAcao = document.createElement("td");

    const botaoExcluir = document.createElement("button");

    botaoExcluir.textContent = "Excluir";

    botaoExcluir.addEventListener("click", function () {
        excluirPessoa(pessoa.id);
    });

    tdAcao.appendChild(botaoExcluir);

    // Adicionando as colunas à linha
    tr.appendChild(tdNome);
    tr.appendChild(tdIdade);
    tr.appendChild(tdAltura);
    tr.appendChild(tdPeso);
    tr.appendChild(tdIMC);
    tr.appendChild(tdClassificacao);
    tr.appendChild(tdAcao);

    return tr;
}


// 7. FUNÇÃO RENDER

function render() {

    tabela.innerHTML = "";

    pessoas.forEach(function (pessoa) {

        const linha = criarLinha(pessoa);

        tabela.appendChild(linha);

    });

}


// 8. LER FORMULÁRIO

function lerFormulario() {

    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };

}


// 9. VALIDAR DADOS

function validarDados(dados) {

    if (dados.nome.length < 2) {
        return "Informe o nome com no mínimo duas letras.";
    }

    if (
        !Number.isInteger(dados.idade) ||
        dados.idade < 1 ||
        dados.idade > 120
    ) {
        return "A idade deve ser um número inteiro entre 1 e 120.";
    }

    if (
        !Number.isFinite(dados.altura) ||
        dados.altura < 0.5 ||
        dados.altura > 2.5
    ) {
        return "A altura deve estar entre 0,50 e 2,50 metros.";
    }

    if (
        !Number.isFinite(dados.peso) ||
        dados.peso < 2 ||
        dados.peso > 500
    ) {
        return "O peso deve estar entre 2 e 500 KG.";
    }

    return "";
}


// 10. MOSTRAR ERRO

function mostrarErro(mensagem) {

    mensagemDeErro.textContent = mensagem;

    mensagemDeErro.hidden = false;

}


// 11. LIMPAR ERRO

function limparErro() {

    mensagemDeErro.textContent = "";

    mensagemDeErro.hidden = true;

}


// 12. ADICIONAR PESSOA

function adicionarPessoa(dados) {

    contador++;

    const pessoa = {
        id: contador,
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    };

    pessoas.push(pessoa);

}


// 13. SALVAR NO LOCALSTORAGE

function salvar() {

    localStorage.setItem(
        chavePessoas,
        JSON.stringify(pessoas)
    );

}


// 14. CARREGAR PESSOAS SALVAS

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


// 15. AJUSTAR CONTADOR DE CÓDIGO

function ajustarContador() {

    let maior = 0;

    pessoas.forEach(function (pessoa) {

        if (Number.isInteger(pessoa.id) && pessoa.id > maior) {
            maior = pessoa.id;
        }

    });

    contador = maior;

}


// 16. EXCLUIR PESSOA

function excluirPessoa(id) {

    pessoas = pessoas.filter(function (pessoa) {
        return pessoa.id !== id;
    });

    salvar();

    render();

}


// 17. EVENTO DE ENVIO DO FORMULÁRIO

formPessoa.addEventListener("submit", function (e) {

    e.preventDefault();

    // Capturar os dados
    const dados = lerFormulario();

    // Validar os dados
    const erro = validarDados(dados);

    if (erro !== "") {

        mostrarErro(erro);

        return;

    }

    // Limpar mensagens de erro
    limparErro();

    // Adicionar pessoa
    adicionarPessoa(dados);

    // Salvar informações
    salvar();

    // Limpar formulário
    formPessoa.reset();

    // Focar no campo nome
    inputNome.focus();

    // Atualizar tabela
    render();

});


// 18. INICIALIZAÇÃO DA APLICAÇÃO

pessoas = carregarPessoas();

ajustarContador();

render();

