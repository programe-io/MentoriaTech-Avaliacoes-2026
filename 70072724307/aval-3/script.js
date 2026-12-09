
// ARRAY DE PESSOAS
const chavePessoas = "pessoas";

let pessoas = carregarPessoas();
let proximoId = 0;


// REFERÊNCIAS DO HTML
const formPessoa = document.getElementById("formPessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const tabela = document.getElementById("tabelaPessoas");


// CALCULAR IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}


// CLASSIFICAR IMC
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


// FORMATAR NÚMEROS
function formatar(valor, casas) {
    return Number(valor).toFixed(casas).replace(".", ",");
}


// CRIAR LINHA DA TABELA
function criarLinha(pessoa) {

    const linha = document.createElement("tr");

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    const nome = document.createElement("td");
    nome.textContent = pessoa.nome;

    const idade = document.createElement("td");
    idade.textContent = pessoa.idade;

    const altura = document.createElement("td");
    altura.textContent = formatar(pessoa.altura, 2) + " m";

    const peso = document.createElement("td");
    peso.textContent = formatar(pessoa.peso, 1) + " KG";

    const valorIMC = document.createElement("td");
    valorIMC.textContent = formatar(imc, 1);

    const tdClassificacao = document.createElement("td");

    const selo = document.createElement("span");
    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);

    linha.appendChild(nome);
    linha.appendChild(idade);
    linha.appendChild(altura);
    linha.appendChild(peso);
    linha.appendChild(valorIMC);
    linha.appendChild(tdClassificacao);

    return linha;
}


// RENDERIZAR TABELA
function render() {

    tabela.innerHTML = "";

    pessoas.forEach(function(pessoa) {
        const linha = criarLinha(pessoa);
        tabela.appendChild(linha);
    });
}


// LER FORMULÁRIO
function lerFormulario() {

    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value.replace(",", ".")),
        peso: Number(inputPeso.value.replace(",", "."))
    };
}


// VALIDAR DADOS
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
        return "A altura deve estar entre 0,5 m e 2,5 m.";
    }

    if (
        !Number.isFinite(dados.peso) ||
        dados.peso < 2 ||
        dados.peso > 500
    ) {
        return "O peso deve estar entre 2 KG e 500 KG.";
    }

    return "";
}


// MOSTRAR ERRO
function mostrarErro(mensagem) {

    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.hidden = false;
}


// LIMPAR ERRO
function limparErro() {

    mensagemDeErro.textContent = "";
    mensagemDeErro.hidden = true;
}


// ADICIONAR PESSOA
function adicionarPessoa(dados) {

    proximoId++;

    const pessoa = {
        id: proximoId,
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    };

    pessoas.push(pessoa);

    return pessoa;
}


// SALVAR NO LOCALSTORAGE
function salvar() {

    localStorage.setItem(
        chavePessoas,
        JSON.stringify(pessoas)
    );
}


// CARREGAR PESSOAS SALVAS
function carregarPessoas() {

    const dadosSalvos = localStorage.getItem(chavePessoas);

    if (dadosSalvos === null) {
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


// AJUSTAR CONTADOR DE CÓDIGO
function ajustarContador() {

    let maior = 0;

    pessoas.forEach(function(pessoa) {

        if (Number.isInteger(pessoa.id) && pessoa.id > maior) {
            maior = pessoa.id;
        }

    });

    proximoId = maior;
}


// EVENTO DE ENVIO DO FORMULÁRIO
formPessoa.addEventListener("submit", function(e) {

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


// INICIALIZAÇÃO DA APLICAÇÃO
ajustarContador();

render();
