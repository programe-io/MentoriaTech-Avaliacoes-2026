
// REFERÊNCIAS DO DOM

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemDeErro = document.getElementById("erro");
const contador = document.getElementById("contador");

// CONFIGURAÇÕES

const chavePessoas = "pessoas";

let pessoas = [];
let proximoId = 1;

// CALCULAR IMC

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// CLASSIFICAR IMC

function classificarIMC(imc) {

    if (imc < 18.5) {
        return { texto: "Abaixo do peso", classe: "baixo" };
    }

    if (imc < 25) {
        return { texto: "Peso normal", classe: "normal" };
    }

    if (imc < 30) {
        return { texto: "Sobrepeso", classe: "sobrepeso" };
    }

    if (imc < 35) {
        return { texto: "Obesidade I", classe: "obesidade" };
    }

    if (imc < 40) {
        return { texto: "Obesidade II", classe: "obesidade" };
    }

    return { texto: "Obesidade III", classe: "obesidade" };
}

// FORMATAR NÚMEROS

function formatar(valor, casas) {
    return Number(valor).toFixed(casas);
}

// CRIAR LINHA

function criarLinha(pessoa) {

    const tr = document.createElement("tr");

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    function criarCelula(texto) {
        const td = document.createElement("td");
        td.textContent = texto;
        return td;
    }

    tr.appendChild(criarCelula(pessoa.id));
    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));

    tr.appendChild(criarCelula(
        formatar(pessoa.altura, 2) + " m"
    ));

    tr.appendChild(criarCelula(
        formatar(pessoa.peso, 1) + " KG"
    ));

    tr.appendChild(criarCelula(
        formatar(imc, 1)
    ));

    // CLASSIFICAÇÃO

    const tdClassificacao = document.createElement("td");
    const selo = document.createElement("span");

    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    // BOTÃO APAGAR

    const tdAcao = document.createElement("td");
    const botaoApagar = document.createElement("button");

    botaoApagar.textContent = "Apagar";
    botaoApagar.classList.add("btn-apagar");

    botaoApagar.addEventListener("click", function() {
        apagarPessoa(pessoa.id);
    });

    tdAcao.appendChild(botaoApagar);
    tr.appendChild(tdAcao);

    return tr;
}

// RENDERIZAR

function render() {

    tabelaPessoas.innerHTML = "";

    contador.textContent =
        "Total de pacientes: " + pessoas.length;

    if (pessoas.length === 0) {

        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 8;
        td.textContent = "Nenhum paciente cadastrado.";
        td.classList.add("vazio");

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);

        return;
    }

    pessoas.forEach(function(pessoa) {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}

// LER FORMULÁRIO

function lerFormulario() {

    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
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
        return "A altura deve estar entre 0,5 e 2,5 metros.";
    }

    if (
        !Number.isFinite(dados.peso) ||
        dados.peso < 2 ||
        dados.peso > 500
    ) {
        return "O peso deve estar entre 2 e 500 kg.";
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

    const pessoa = {
        id: proximoId++,
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    };

    pessoas.push(pessoa);
}

// SALVAR

function salvar() {

    try {

        localStorage.setItem(
            chavePessoas,
            JSON.stringify(pessoas)
        );

        return true;

    } catch (erro) {
        console.error("Erro ao salvar:", erro);
        return false;
    }
}

// CARREGAR PESSOAS

function carregarPessoas() {

    const dados = localStorage.getItem(chavePessoas);

    if (dados === null) {
        return [];
    }

    try {

        const lista = JSON.parse(dados);

        if (Array.isArray(lista)) {
            return lista;
        }

        return [];

    } catch (erro) {

        console.error("Erro ao carregar pessoas:", erro);
        return [];
    }
}

// AJUSTAR CONTADOR

function ajustarContador() {

    let maior = 0;

    pessoas.forEach(function(pessoa) {

        if (Number.isInteger(pessoa.id) && pessoa.id > maior) {
            maior = pessoa.id;
        }

    });

    proximoId = maior + 1;
}

// APAGAR PESSOA

function apagarPessoa(id) {

    const confirmar = confirm(
        "Deseja realmente apagar este paciente?"
    );

    if (!confirmar) {
        return;
    }

    const listaAnterior = pessoas;

    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    if (!salvar()) {
        pessoas = listaAnterior;
        mostrarErro("Não foi possível salvar a exclusão.");
        return;
    }

    limparErro();
    render();
}

// EVENTO SUBMIT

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

    if (!salvar()) {
        pessoas.pop();
        proximoId--;
        mostrarErro("Não foi possível salvar o paciente.");
        return;
    }

    render();

    formPessoa.reset();

    inputNome.focus();

});

// INICIALIZAÇÃO

pessoas = carregarPessoas();

ajustarContador();

render();
