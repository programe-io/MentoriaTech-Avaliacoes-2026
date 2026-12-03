
// LISTA DE PESSOAS CADASTRADAS
let pessoas = [];

let indiceEdicao = null;

// ELEMENTOS DO HTML
const formulario = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");
const mensagemErro = document.getElementById("erro");
const tituloForm = document.getElementById("titulo-form");
const botaoSalvar = document.getElementById("btn-salvar");
const botaoCancelar = document.getElementById("btn-cancelar");

// CLASSIFICAÇÃO DO IMC
function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Peso adequado";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else if (imc < 35) {
        return "Obesidade grau I";
    } else if (imc < 40) {
        return "Obesidade grau II";
    } else {
        return "Obesidade grau III";
    }
}

// VALIDAR OS DADOS
function validarPessoa(nome, idade, altura, peso) {
    if (nome.trim().length < 2) {
        throw new Error("Digite um nome válido.");
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        throw new Error("Digite uma idade entre 1 e 120 anos.");
    }

    if (altura < 0.5 || altura > 2.5) {
        throw new Error("Digite uma altura válida.");
    }

    if (peso < 2 || peso > 500) {
        throw new Error("Digite um peso válido.");
    }
}

// CALCULAR IMC
function calcularIMC(altura, peso) {
    return peso / (altura * altura);
}

// CADASTRAR OU ATUALIZAR PESSOA
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    try {
        const nome = document.getElementById("input-nome").value;
        const idade = Number(document.getElementById("input-idade").value);
        const altura = Number(document.getElementById("input-altura").value);
        const peso = Number(document.getElementById("input-peso").value);

        if (
            document.getElementById("input-idade").value === "" ||
            document.getElementById("input-altura").value === "" ||
            document.getElementById("input-peso").value === ""
        ) {
            throw new Error("Preencha todos os campos.");
        }

        validarPessoa(nome, idade, altura, peso);

        const imc = calcularIMC(altura, peso);

        const pessoa = {
            nome,
            idade,
            altura,
            peso,
            imc,
            classificacao: classificarIMC(imc)
        };

        if (indiceEdicao === null) {
            pessoas.push(pessoa);
        } else {
            pessoas[indiceEdicao] = pessoa;
            indiceEdicao = null;
        }

        formulario.reset();
        mensagemErro.hidden = true;

        tituloForm.textContent = "Nova pessoa";
        botaoSalvar.textContent = "Salvar";
        botaoCancelar.hidden = true;

        listarPessoas();

    } catch (erro) {
        mensagemErro.textContent = erro.message;
        mensagemErro.hidden = false;
    }
});

// LISTAR PESSOAS NA TABELA
function listarPessoas() {
    tabela.innerHTML = "";

    pessoas.forEach(function(pessoa, indice) {
        const linha = document.createElement("tr");

        const dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            pessoa.imc.toFixed(2),
            pessoa.classificacao
        ];

        dados.forEach(function(dado) {
            const coluna = document.createElement("td");
            coluna.textContent = dado;
            linha.appendChild(coluna);
        });

        const colunaAcoes = document.createElement("td");

        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.type = "button";
        botaoEditar.addEventListener("click", function() {
            editarPessoa(indice);
        });

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.type = "button";
        botaoExcluir.className = "secundario";
        botaoExcluir.style.marginLeft = "5px";

        botaoExcluir.addEventListener("click", function() {
            excluirPessoa(indice);
        });

        colunaAcoes.appendChild(botaoEditar);
        colunaAcoes.appendChild(botaoExcluir);

        linha.appendChild(colunaAcoes);
        tabela.appendChild(linha);
    });
}

// EDITAR PESSOA
function editarPessoa(indice) {
    const pessoa = pessoas[indice];

    document.getElementById("input-nome").value = pessoa.nome;
    document.getElementById("input-idade").value = pessoa.idade;
    document.getElementById("input-altura").value = pessoa.altura;
    document.getElementById("input-peso").value = pessoa.peso;

    indiceEdicao = indice;

    tituloForm.textContent = "Editar pessoa";
    botaoSalvar.textContent = "Atualizar";
    botaoCancelar.hidden = false;

    mensagemErro.hidden = true;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// EXCLUIR PESSOA
function excluirPessoa(indice) {
    const confirmar = confirm("Deseja realmente excluir esta pessoa?");

    if (confirmar) {
        pessoas.splice(indice, 1);
        cancelarEdicao();
        listarPessoas();
    }
}

// CANCELAR EDIÇÃO
function cancelarEdicao() {
    formulario.reset();

    indiceEdicao = null;

    tituloForm.textContent = "Nova pessoa";
    botaoSalvar.textContent = "Salvar";
    botaoCancelar.hidden = true;

    mensagemErro.hidden = true;
}

// BOTÃO CANCELAR
botaoCancelar.addEventListener("click", cancelarEdicao);
