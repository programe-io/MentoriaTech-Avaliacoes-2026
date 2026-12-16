/* ==========================================================
   Calculadora de IMC
   ========================================================== */

// Chave utilizada no localStorage
const CHAVE_PESSOAS = "pessoas";

// Array principal
let pessoas = carregarPessoas();

// Controle de edição
let idEmEdicao = null;

// Contador para gerar IDs
let contadorId = pessoas.reduce((maior, pessoa) => {
    return Math.max(maior, pessoa.id);
}, 0);

// Mapeamento dos elementos do DOM
const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemErro = document.getElementById("erro");

const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

// ==========================================================
// LOCAL STORAGE
// ==========================================================

function salvarPessoas() {
    localStorage.setItem(
        CHAVE_PESSOAS,
        JSON.stringify(pessoas)
    );
}

function carregarPessoas() {
    try {
        const dados = localStorage.getItem(CHAVE_PESSOAS);

        if (!dados) {
            return [];
        }

        const lista = JSON.parse(dados);

        return Array.isArray(lista) ? lista : [];

    } catch (erro) {
        console.error("Erro ao carregar os dados:", erro);
        return [];
    }
}

// ==========================================================
// GERAÇÃO DE ID
// ==========================================================

function gerarId() {
    contadorId++;
    return contadorId;
}

// ==========================================================
// CÁLCULO DO IMC
// ==========================================================

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// ==========================================================
// CLASSIFICAÇÃO DO IMC
// ==========================================================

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

// ==========================================================
// MENSAGENS DE ERRO
// ==========================================================

function mostrarErro(mensagem) {
    mensagemErro.textContent = mensagem;
    mensagemErro.hidden = false;
}

function limparErro() {
    mensagemErro.textContent = "";
    mensagemErro.hidden = true;

    document.querySelectorAll("input").forEach(input => {
        input.classList.remove("invalido");
    });
}

// ==========================================================
// VALIDAÇÃO DOS CAMPOS
// ==========================================================

function validarDados(nome, idade, altura, peso) {

    limparErro();

    if (!nome) {
        inputNome.classList.add("invalido");
        mostrarErro("Informe o nome da pessoa.");
        return false;
    }

    if (nome.length > 50) {
        inputNome.classList.add("invalido");
        mostrarErro("O nome deve ter no máximo 50 caracteres.");
        return false;
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        inputIdade.classList.add("invalido");
        mostrarErro("Informe uma idade entre 1 e 120 anos.");
        return false;
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        inputAltura.classList.add("invalido");
        mostrarErro("Informe uma altura entre 0,50 m e 2,50 m.");
        return false;
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        inputPeso.classList.add("invalido");
        mostrarErro("Informe um peso entre 2 kg e 500 kg.");
        return false;
    }

    return true;
}

// ==========================================================
// CRIAR CÉLULA DA TABELA
// ==========================================================

function criarCelula(texto) {

    const td = document.createElement("td");

    td.textContent = texto;

    return td;
}

// ==========================================================
// CRIAR BOTÃO DE AÇÃO
// ==========================================================

function criarBotao(texto, acao, classe = "") {

    const botao = document.createElement("button");

    botao.type = "button";
    botao.textContent = texto;
    botao.dataset.acao = acao;

    if (classe) {
        botao.classList.add(classe);
    }

    return botao;
}

// ==========================================================
// RENDERIZAÇÃO DA TABELA
// ==========================================================

function render() {

    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {

        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 7;
        celula.classList.add("vazio");
        celula.textContent = "Nenhuma pessoa cadastrada.";

        linha.appendChild(celula);
        tabelaPessoas.appendChild(linha);

        return;
    }

    pessoas.forEach(pessoa => {

        const linha = document.createElement("tr");

        linha.dataset.id = pessoa.id;

        if (pessoa.id === idEmEdicao) {
            linha.classList.add("em-edicao");
        }

        const imc = calcularIMC(
            pessoa.peso,
            pessoa.altura
        );

        const classificacao = classificarIMC(imc);

        // Dados da pessoa
        linha.appendChild(criarCelula(pessoa.nome));
        linha.appendChild(criarCelula(pessoa.idade));
        linha.appendChild(criarCelula(pessoa.altura.toFixed(2) + " m"));
        linha.appendChild(criarCelula(pessoa.peso.toFixed(1) + " kg"));
        linha.appendChild(criarCelula(imc.toFixed(2)));

        // Classificação
        const celulaClassificacao = document.createElement("td");

        const selo = document.createElement("span");

        selo.classList.add("selo", classificacao.classe);
        selo.textContent = classificacao.texto;

        celulaClassificacao.appendChild(selo);

        linha.appendChild(celulaClassificacao);

        // Botões de ação
        const celulaAcoes = document.createElement("td");

        celulaAcoes.classList.add("acoes");

        const btnEditar = criarBotao("Editar", "editar");
        const btnRemover = criarBotao("Excluir", "remover", "remover");

        celulaAcoes.appendChild(btnEditar);
        celulaAcoes.appendChild(btnRemover);

        linha.appendChild(celulaAcoes);

        tabelaPessoas.appendChild(linha);
    });
}

// ==========================================================
// LIMPAR FORMULÁRIO
// ==========================================================

function limparFormulario() {

    formPessoa.reset();

    limparErro();

    idEmEdicao = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";

    btnCancelar.hidden = true;

    render();
}

// ==========================================================
// CADASTRAR OU EDITAR PESSOA
// ==========================================================

formPessoa.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    if (!validarDados(nome, idade, altura, peso)) {
        return;
    }

    if (idEmEdicao !== null) {

        const pessoa = pessoas.find(p => p.id === idEmEdicao);

        if (!pessoa) {
            limparFormulario();
            return;
        }

        pessoa.nome = nome;
        pessoa.idade = idade;
        pessoa.altura = altura;
        pessoa.peso = peso;

    } else {

        const novaPessoa = {
            id: gerarId(),
            nome: nome,
            idade: idade,
            altura: altura,
            peso: peso
        };

        pessoas.push(novaPessoa);
    }

    salvarPessoas();

    limparFormulario();

});

// ==========================================================
// EDITAR PESSOA
// ==========================================================

function editarPessoa(id) {

    const pessoa = pessoas.find(p => p.id === id);

    if (!pessoa) {
        return;
    }

    idEmEdicao = id;

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";

    btnCancelar.hidden = false;

    limparErro();

    render();

    inputNome.focus();
}

// ==========================================================
// EXCLUIR PESSOA
// ==========================================================

function removerPessoa(id) {

    const pessoa = pessoas.find(p => p.id === id);

    if (!pessoa) {
        return;
    }

    const confirmar = confirm(
        `Deseja realmente excluir ${pessoa.nome}?`
    );

    if (!confirmar) {
        return;
    }

    pessoas = pessoas.filter(p => p.id !== id);

    if (idEmEdicao === id) {
        idEmEdicao = null;
        formPessoa.reset();

        tituloForm.textContent = "Nova pessoa";
        btnSalvar.textContent = "Salvar";
        btnCancelar.hidden = true;
    }

    salvarPessoas();

    limparErro();

    render();
}

// ==========================================================
// EVENTOS DOS BOTÕES DA TABELA
// ==========================================================

tabelaPessoas.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) {
        return;
    }

    const linha = botao.closest("tr");

    if (!linha) {
        return;
    }

    const id = Number(linha.dataset.id);

    const acao = botao.dataset.acao;

    if (acao === "editar") {
        editarPessoa(id);
    }

    if (acao === "remover") {
        removerPessoa(id);
    }
});

// ==========================================================
// CANCELAR EDIÇÃO
// ==========================================================

btnCancelar.addEventListener("click", function() {
    limparFormulario();
});

// ==========================================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ==========================================================

render();
