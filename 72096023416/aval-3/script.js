
// ELEMENTOS DO HTML

const formulario = document.getElementById("form-pessoa");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabela = document.getElementById("tabela-pessoas");
const mensagemErro = document.getElementById("erro");

const tituloForm = document.getElementById("titulo-form");

const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

const totalPessoas = document.getElementById("total-pessoas");

// LISTA DE PESSOAS

let pessoas = [];

let indiceEdicao = null;


// VALIDAR DADOS

function validarDados(nome, idade, altura, peso) {

    if (nome.length < 2) {
        throw new Error("Informe um nome válido.");
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        throw new Error("Informe uma idade entre 1 e 120 anos.");
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        throw new Error("Informe uma altura válida.");
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        throw new Error("Informe um peso válido.");
    }

}


// CALCULAR IMC

function calcularIMC(peso, altura) {

    return peso / (altura * altura);

}


// CLASSIFICAR IMC

function classificarIMC(imc) {

    if (imc < 18.5) {
        return "Abaixo do peso";
    }

    if (imc < 25) {
        return "Peso normal";
    }

    if (imc < 30) {
        return "Sobrepeso";
    }

    if (imc < 35) {
        return "Obesidade grau I";
    }

    if (imc < 40) {
        return "Obesidade grau II";
    }

    return "Obesidade grau III";

}


// MOSTRAR ERRO

function mostrarErro(mensagem) {

    mensagemErro.textContent = mensagem;
    mensagemErro.hidden = false;

}


// LIMPAR ERRO

function limparErro() {

    mensagemErro.textContent = "";
    mensagemErro.hidden = true;

}


// LIMPAR FORMULÁRIO

function limparFormulario() {

    formulario.reset();

    limparErro();

    indiceEdicao = null;

    tituloForm.textContent = "Nova pessoa";

    btnSalvar.textContent = "Salvar cadastro";

    btnCancelar.hidden = true;

}


// CADASTRAR OU ATUALIZAR

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        const nome = inputNome.value.trim();
        const idade = Number(inputIdade.value);
        const altura = Number(inputAltura.value);
        const peso = Number(inputPeso.value);

        validarDados(nome, idade, altura, peso);

        const imc = calcularIMC(peso, altura);

        const pessoa = {
            nome: nome,
            idade: idade,
            altura: altura,
            peso: peso,
            imc: imc,
            classificacao: classificarIMC(imc)
        };

        if (indiceEdicao === null) {

            pessoas.push(pessoa);

        } else {

            pessoas[indiceEdicao] = pessoa;

        }

        limparFormulario();

        renderizarTabela();

    } catch (erro) {

        mostrarErro(erro.message);

    }

});


// RENDERIZAR TABELA

function renderizarTabela() {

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

        dados.forEach(function(valor) {

            const celula = document.createElement("td");

            celula.textContent = valor;

            linha.appendChild(celula);

        });

        // BOTÃO EDITAR

        const celulaAcoes = document.createElement("td");

        const btnEditar = document.createElement("button");

        btnEditar.textContent = "Editar";
        btnEditar.type = "button";

        btnEditar.addEventListener("click", function() {

            editarPessoa(indice);

        });

        // BOTÃO EXCLUIR

        const btnExcluir = document.createElement("button");

        btnExcluir.textContent = "Excluir";
        btnExcluir.type = "button";
        btnExcluir.classList.add("secundario");

        btnExcluir.addEventListener("click", function() {

            excluirPessoa(indice);

        });

        celulaAcoes.appendChild(btnEditar);
        celulaAcoes.appendChild(btnExcluir);

        linha.appendChild(celulaAcoes);

        tabela.appendChild(linha);

    });

    totalPessoas.textContent =
        "Total de pessoas: " + pessoas.length;

}


// EDITAR PESSOA

function editarPessoa(indice) {

    const pessoa = pessoas[indice];

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    indiceEdicao = indice;

    tituloForm.textContent = "Editar pessoa";

    btnSalvar.textContent = "Atualizar cadastro";

    btnCancelar.hidden = false;

    limparErro();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// EXCLUIR PESSOA

function excluirPessoa(indice) {

    const confirmar = confirm(
        "Deseja realmente excluir esta pessoa?"
    );

    if (!confirmar) {
        return;
    }

    pessoas.splice(indice, 1);

    limparFormulario();

    renderizarTabela();

}


// CANCELAR EDIÇÃO

btnCancelar.addEventListener("click", function() {

    limparFormulario();

});


// INICIAR SISTEMA

renderizarTabela();
