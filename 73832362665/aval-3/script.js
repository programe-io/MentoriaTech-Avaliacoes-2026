// REFERÊNCIAS DO HTML

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const listaPessoas = document.getElementById("lista-pessoas");
const contador = document.getElementById("contador");

// ARMAZENAMENTO

const chavePessoas = "pessoas";

function carregarPessoas() {
    const dados = localStorage.getItem(chavePessoas);

    if (!dados) {
        return [];
    }

    try {
        const pessoasSalvas = JSON.parse(dados);

        return Array.isArray(pessoasSalvas)
            ? pessoasSalvas
            : [];

    } catch (erro) {
        console.error("Erro ao carregar pessoas:", erro);
        return [];
    }
}

let pessoas = carregarPessoas();

let proximoId = 1;

function ajustarContadorCodigo() {
    let maior = 0;

    pessoas.forEach(pessoa => {
        if (Number.isInteger(pessoa.id) && pessoa.id > maior) {
            maior = pessoa.id;
        }
    });

    proximoId = maior + 1;
}

function salvar() {
    localStorage.setItem(
        chavePessoas,
        JSON.stringify(pessoas)
    );
}

// CÁLCULO DO IMC

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// CLASSIFICAÇÃO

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

    return {
        texto: "Obesidade",
        classe: "obesidade"
    };
}

// FORMATAÇÃO

function formatar(valor, casas) {
    return Number(valor).toFixed(casas);
}

// CRIAR ELEMENTO HTML

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);

    if (classe) {
        elemento.className = classe;
    }

    elemento.textContent = texto;

    return elemento;
}

// CRIAR LINHA DA TABELA

function criarLinha(pessoa) {

    const linha = document.createElement("tr");

    const imc = calcularIMC(
        pessoa.peso,
        pessoa.altura
    );

    const classificacao = classificarIMC(imc);

    const dados = [
        pessoa.id,
        pessoa.nome,
        pessoa.idade,
        formatar(pessoa.altura, 2) + " m",
        formatar(pessoa.peso, 1) + " kg",
        formatar(imc, 1)
    ];

    dados.forEach(valor => {
        const td = criarElemento("td", "", valor);
        linha.appendChild(td);
    });

    const tdClassificacao = document.createElement("td");

    const selo = criarElemento(
        "span",
        "selo " + classificacao.classe,
        classificacao.texto
    );

    tdClassificacao.appendChild(selo);
    linha.appendChild(tdClassificacao);

    // BOTÃO DE EXCLUIR

    const tdAcao = document.createElement("td");

    const botaoApagar = criarElemento(
        "button",
        "btn-apagar",
        "Apagar"
    );

    botaoApagar.type = "button";

    botaoApagar.addEventListener("click", () => {
        apagarPessoa(pessoa.id);
    });

    tdAcao.appendChild(botaoApagar);
    linha.appendChild(tdAcao);

    return linha;
}

// RENDERIZAR TABELA

function render() {

    listaPessoas.innerHTML = "";

    pessoas.forEach(pessoa => {
        listaPessoas.appendChild(criarLinha(pessoa));
    });

    contador.textContent =
        `Total de pacientes: ${pessoas.length}`;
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
        return "A altura deve estar entre 0,50 m e 2,50 m.";
    }

    if (
        !Number.isFinite(dados.peso) ||
        dados.peso < 2 ||
        dados.peso > 500
    ) {
        return "O peso deve estar entre 2 kg e 500 kg.";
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

// APAGAR PESSOA

function apagarPessoa(id) {

    pessoas = pessoas.filter(pessoa => pessoa.id !== id);

    salvar();
    render();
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

    render();

    formPessoa.reset();

    inputNome.focus();
});

// INICIALIZAÇÃO

ajustarContadorCodigo();

render();
