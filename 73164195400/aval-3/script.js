
// ==========================================================
// Calculadora de IMC
// ==========================================================

// Elementos do HTML
const formulario = document.getElementById("form-pessoa");
const tituloForm = document.getElementById("titulo-form");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

const mensagemErro = document.getElementById("erro");
const tabelaPessoas = document.getElementById("tabela-pessoas");

// Lista de pessoas cadastradas
let pessoas = [];

// Identificador da pessoa em edição
let pessoaEmEdicao = null;


// ==========================================================
// Cálculo e classificação do IMC
// ==========================================================

function calcularIMC(altura, peso) {
    return peso / (altura * altura);
}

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
// Exibição de mensagens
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
// Validação dos campos
// ==========================================================

function validarFormulario() {
    limparErro();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    if (!nome) {
        inputNome.classList.add("invalido");
        mostrarErro("Informe o nome da pessoa.");
        inputNome.focus();
        return false;
    }

    if (nome.length > 50) {
        mostrarErro("O nome deve ter no máximo 50 caracteres.");
        inputNome.focus();
        return false;
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        inputIdade.classList.add("invalido");
        mostrarErro("Informe uma idade entre 1 e 120 anos.");
        inputIdade.focus();
        return false;
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        inputAltura.classList.add("invalido");
        mostrarErro("Informe uma altura entre 0,5 e 2,5 metros.");
        inputAltura.focus();
        return false;
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        inputPeso.classList.add("invalido");
        mostrarErro("Informe um peso entre 2 e 500 kg.");
        inputPeso.focus();
        return false;
    }

    return true;
}


// ==========================================================
// Limpar formulário
// ==========================================================

function limparFormulario() {
    formulario.reset();

    pessoaEmEdicao = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    limparErro();
}


// ==========================================================
// Cadastrar ou atualizar pessoa
// ==========================================================

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    const pessoa = {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };

    if (pessoaEmEdicao !== null) {
        pessoas[pessoaEmEdicao] = pessoa;
    } else {
        pessoas.push(pessoa);
    }

    limparFormulario();
    renderizarTabela();
});


// ==========================================================
// Renderizar tabela
// ==========================================================

function renderizarTabela() {
    tabelaPessoas.innerHTML = "";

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

    pessoas.forEach((pessoa, indice) => {
        const imc = calcularIMC(pessoa.altura, pessoa.peso);
        const classificacao = classificarIMC(imc);

        const linha = document.createElement("tr");

        if (pessoaEmEdicao === indice) {
            linha.classList.add("em-edicao");
        }

        // Nome
        adicionarCelula(linha, pessoa.nome);

        // Idade
        adicionarCelula(linha, pessoa.idade);

        // Altura
        adicionarCelula(linha, pessoa.altura.toFixed(2) + " m");

        // Peso
        adicionarCelula(linha, pessoa.peso.toFixed(1) + " kg");

        // IMC
        adicionarCelula(linha, imc.toFixed(2));

        // Classificação
        const celulaClassificacao = document.createElement("td");
        const selo = document.createElement("span");

        selo.className = "selo " + classificacao.classe;
        selo.textContent = classificacao.texto;

        celulaClassificacao.appendChild(selo);
        linha.appendChild(celulaClassificacao);

        // Ações
        const celulaAcoes = document.createElement("td");
        celulaAcoes.className = "acoes";

        const botaoEditar = document.createElement("button");
        botaoEditar.type = "button";
        botaoEditar.textContent = "Editar";

        botaoEditar.addEventListener("click", function() {
            editarPessoa(indice);
        });

        const botaoRemover = document.createElement("button");
        botaoRemover.type = "button";
        botaoRemover.textContent = "Excluir";
        botaoRemover.className = "remover";

        botaoRemover.addEventListener("click", function() {
            removerPessoa(indice);
        });

        celulaAcoes.appendChild(botaoEditar);
        celulaAcoes.appendChild(botaoRemover);

        linha.appendChild(celulaAcoes);

        tabelaPessoas.appendChild(linha);
    });
}


// ==========================================================
// Criar células da tabela
// ==========================================================

function adicionarCelula(linha, valor) {
    const coluna = document.createElement("td");
    coluna.textContent = valor;

    linha.appendChild(coluna);
}


// ==========================================================
// Editar pessoa
// ==========================================================

function editarPessoa(indice) {
    const pessoa = pessoas[indice];

    pessoaEmEdicao = indice;

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    limparErro();
    renderizarTabela();

    inputNome.focus();
}


// ==========================================================
// Excluir pessoa
// ==========================================================

function removerPessoa(indice) {
    const pessoa = pessoas[indice];

    const confirmar = confirm(
        `Deseja realmente excluir ${pessoa.nome}?`
    );

    if (!confirmar) {
        return;
    }

    pessoas.splice(indice, 1);

    // Cancela a edição se a pessoa excluída estava sendo editada
    if (pessoaEmEdicao === indice) {
        limparFormulario();
    } else if (pessoaEmEdicao !== null && pessoaEmEdicao > indice) {
        pessoaEmEdicao--;
    }

    renderizarTabela();
}


// ==========================================================
// Cancelar edição
// ==========================================================

btnCancelar.addEventListener("click", function() {
    limparFormulario();
    renderizarTabela();
});


// ==========================================================
// Inicialização
// ==========================================================

renderizarTabela();
