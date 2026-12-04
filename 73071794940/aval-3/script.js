
// ==========================================================
// CALCULADORA DE IMC
// ==========================================================


// ==========================================================
// ELEMENTOS DO HTML
// ==========================================================

const formulario = document.getElementById("form-pessoa");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");

const mensagemErro = document.getElementById("erro");


// ==========================================================
// LISTA DE PESSOAS
// ==========================================================

let pessoas = [];

let proximoId = 1;


// ==========================================================
// CLASSIFICACAO DO IMC
// ==========================================================

function classificarIMC(imc) {

    if (imc < 18.5) {

        return {
            texto: "Abaixo do peso",
            classe: "abaixo"
        };

    } else if (imc < 25) {

        return {
            texto: "Peso normal",
            classe: "normal"
        };

    } else if (imc < 30) {

        return {
            texto: "Sobrepeso",
            classe: "sobrepeso"
        };

    } else {

        return {
            texto: "Obesidade",
            classe: "obesidade"
        };

    }

}


// ==========================================================
// LIMPAR ERROS
// ==========================================================

function limparErro() {

    mensagemErro.textContent = "";

    mensagemErro.hidden = true;

    document.querySelectorAll("#form-pessoa input").forEach(input => {

        input.classList.remove("invalido");

    });

}


// ==========================================================
// MOSTRAR ERRO
// ==========================================================

function mostrarErro(campo, mensagem) {

    campo.classList.add("invalido");

    mensagemErro.textContent = mensagem;

    mensagemErro.hidden = false;

    campo.focus();

}


// ==========================================================
// FORMATAR NUMEROS
// ==========================================================

function formatarNumero(valor, casas) {

    return valor.toFixed(casas).replace(".", ",");

}


// ==========================================================
// CADASTRAR PESSOA
// ==========================================================

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    limparErro();


    // Capturar os valores

    const nome = inputNome.value.trim();

    const idade = Number(inputIdade.value);

    const altura = Number(inputAltura.value);

    const peso = Number(inputPeso.value);


    // ======================================================
    // VALIDAR NOME
    // ======================================================

    if (nome === "") {

        mostrarErro(
            inputNome,
            "Digite o nome da pessoa."
        );

        return;

    }


    // ======================================================
    // VALIDAR IDADE
    // ======================================================

    if (
        inputIdade.value === "" ||
        !Number.isInteger(idade) ||
        idade < 1 ||
        idade > 120
    ) {

        mostrarErro(
            inputIdade,
            "Digite uma idade válida entre 1 e 120 anos."
        );

        return;

    }


    // ======================================================
    // VALIDAR ALTURA
    // ======================================================

    if (
        inputAltura.value === "" ||
        !Number.isFinite(altura) ||
        altura < 0.5 ||
        altura > 2.5
    ) {

        mostrarErro(
            inputAltura,
            "Digite uma altura válida entre 0,50 e 2,50 metros."
        );

        return;

    }


    // ======================================================
    // VALIDAR PESO
    // ======================================================

    if (
        inputPeso.value === "" ||
        !Number.isFinite(peso) ||
        peso < 2 ||
        peso > 500
    ) {

        mostrarErro(
            inputPeso,
            "Digite um peso válido entre 2 e 500 kg."
        );

        return;

    }


    // ======================================================
    // CALCULAR IMC
    // ======================================================

    const imc = peso / (altura * altura);


    // Classificar IMC

    const classificacao = classificarIMC(imc);


    // ======================================================
    // CRIAR CADASTRO
    // ======================================================

    const pessoa = {

        id: proximoId++,

        nome: nome,

        idade: idade,

        altura: altura,

        peso: peso,

        imc: imc,

        classificacao: classificacao

    };


    // Adicionar à lista

    pessoas.push(pessoa);


    // Atualizar tabela

    renderizarTabela();


    // Limpar formulário

    formulario.reset();

    limparErro();

});


// ==========================================================
// EXIBIR PESSOAS NA TABELA
// ==========================================================

function renderizarTabela() {

    // Limpar conteúdo anterior

    tabelaPessoas.innerHTML = "";


    // ======================================================
    // VERIFICAR SE A TABELA ESTA VAZIA
    // ======================================================

    if (pessoas.length === 0) {

        const linha = document.createElement("tr");

        const coluna = document.createElement("td");

        coluna.colSpan = 7;

        coluna.className = "vazio";

        coluna.textContent = "Nenhuma pessoa cadastrada.";

        linha.appendChild(coluna);

        tabelaPessoas.appendChild(linha);

        return;

    }


    // ======================================================
    // PERCORRER OS CADASTROS
    // ======================================================

    pessoas.forEach(function(pessoa) {

        const linha = document.createElement("tr");


        // --------------------------------------------------
        // NOME
        // --------------------------------------------------

        const colunaNome = document.createElement("td");

        colunaNome.textContent = pessoa.nome;

        linha.appendChild(colunaNome);


        // --------------------------------------------------
        // IDADE
        // --------------------------------------------------

        const colunaIdade = document.createElement("td");

        colunaIdade.textContent = pessoa.idade;

        linha.appendChild(colunaIdade);


        // --------------------------------------------------
        // ALTURA
        // --------------------------------------------------

        const colunaAltura = document.createElement("td");

        colunaAltura.textContent =
            formatarNumero(pessoa.altura, 2) + " m";

        linha.appendChild(colunaAltura);


        // --------------------------------------------------
        // PESO
        // --------------------------------------------------

        const colunaPeso = document.createElement("td");

        colunaPeso.textContent =
            formatarNumero(pessoa.peso, 1) + " kg";

        linha.appendChild(colunaPeso);


        // --------------------------------------------------
        // IMC
        // --------------------------------------------------

        const colunaIMC = document.createElement("td");

        colunaIMC.textContent =
            formatarNumero(pessoa.imc, 1);

        linha.appendChild(colunaIMC);


        // --------------------------------------------------
        // CLASSIFICACAO
        // --------------------------------------------------

        const colunaClassificacao = document.createElement("td");

        const selo = document.createElement("span");

        selo.className = "selo " + pessoa.classificacao.classe;

        selo.textContent = pessoa.classificacao.texto;

        colunaClassificacao.appendChild(selo);

        linha.appendChild(colunaClassificacao);


        // --------------------------------------------------
        // ACOES - EXCLUIR
        // --------------------------------------------------

        const colunaAcoes = document.createElement("td");

        colunaAcoes.className = "acoes";


        // Criar botao

        const botaoExcluir = document.createElement("button");

        botaoExcluir.type = "button";

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.className = "remover";


        // Identificar individualmente o cadastro

        botaoExcluir.dataset.id = pessoa.id;


        // Adicionar botao à coluna

        colunaAcoes.appendChild(botaoExcluir);

        linha.appendChild(colunaAcoes);


        // Adicionar linha à tabela

        tabelaPessoas.appendChild(linha);

    });

}


// ==========================================================
// EVENTO DE EXCLUSAO
// ==========================================================

// Este evento e registrado uma unica vez.
// Continua funcionando mesmo quando a tabela e atualizada.

tabelaPessoas.addEventListener("click", function(event) {

    const botao = event.target.closest("button.remover");


    // Verificar se clicou no botao excluir

    if (!botao || !tabelaPessoas.contains(botao)) {

        return;

    }


    // Recuperar o ID do cadastro

    const id = Number(botao.dataset.id);


    // Procurar a pessoa correspondente

    const indice = pessoas.findIndex(function(pessoa) {

        return pessoa.id === id;

    });


    // Verificar se o cadastro existe

    if (indice === -1) {

        return;

    }


    // Confirmar exclusao

    excluirPessoa(indice);

});


// ==========================================================
// FUNCAO EXCLUIR PESSOA
// ==========================================================

function excluirPessoa(indice) {

    const pessoa = pessoas[indice];


    // Confirmacao

    const confirmar = confirm(
        "Deseja realmente excluir " + pessoa.nome + "?"
    );


    if (!confirmar) {

        return;

    }


    // Remover pessoa da lista

    pessoas.splice(indice, 1);


    // Atualizar tabela

    renderizarTabela();

}


// ==========================================================
// INICIALIZAR SISTEMA
// ==========================================================

renderizarTabela();
