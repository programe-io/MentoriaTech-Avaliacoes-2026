let pessoas = [];
let proximoId = 1;
let pessoaEditando = null;

// Capturando os elementos HTML
const formulario = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");
const mensagemErro = document.getElementById("erro");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const botaoCancelar = document.getElementById("btn-cancelar");
const tituloFormulario = document.getElementById("titulo-form");

// Verifica se os dados são válidos
function verificarPessoa(nome, idade, altura, peso) {

    if (nome.trim().length < 3) {
        throw new Error("O nome deve possuir pelo menos 3 caracteres!");
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        throw new Error("Informe uma idade válida entre 1 e 120 anos!");
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        throw new Error("Informe uma altura válida entre 0.5 e 2.5 metros!");
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        throw new Error("Informe um peso válido entre 2 e 500 kg!");
    }
}

// Calcula o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classifica o IMC (referência para adultos)
function classificarIMC(imc) {

    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Peso normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else if (imc < 35) {
        return "Obesidade I";
    } else if (imc < 40) {
        return "Obesidade II";
    } else {
        return "Obesidade III";
    }
}

// Cadastra uma pessoa
function cadastrarPessoa(nome, idade, altura, peso) {

    verificarPessoa(nome, idade, altura, peso);

    let pessoa = {
        id: proximoId++,
        nome: nome.trim(),
        idade: idade,
        altura: altura,
        peso: peso,
        imc: calcularIMC(peso, altura)
    };

    pessoas.push(pessoa);

    atualizarTabela();
}

// Mostra as pessoas na tabela
function atualizarTabela() {

    tabela.innerHTML = "";

    pessoas.forEach(function(pessoa) {

        let linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${pessoa.nome}</td>
            <td>${pessoa.idade}</td>
            <td>${pessoa.altura.toFixed(2)} m</td>
            <td>${pessoa.peso.toFixed(1)} kg</td>
            <td>${pessoa.imc.toFixed(2)}</td>
            <td>${classificarIMC(pessoa.imc)}</td>
            <td>
                <button type="button" onclick="editarPessoa(${pessoa.id})">Editar</button>
                <button type="button" onclick="excluirPessoa(${pessoa.id})">Excluir</button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

// Edita uma pessoa cadastrada
function editarPessoa(id) {

    let pessoa = pessoas.find(function(p) {
        return p.id === id;
    });

    if (!pessoa) return;

    pessoaEditando = id;

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloFormulario.textContent = "Editar pessoa";
    document.getElementById("btn-salvar").textContent = "Atualizar";
    botaoCancelar.hidden = false;

    mensagemErro.hidden = true;
}

// Exclui uma pessoa
function excluirPessoa(id) {

    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    if (pessoaEditando === id) {
        cancelarEdicao();
    }

    atualizarTabela();
}

// Cancela a edição
function cancelarEdicao() {

    pessoaEditando = null;
    formulario.reset();

    tituloFormulario.textContent = "Nova pessoa";
    document.getElementById("btn-salvar").textContent = "Salvar";

    botaoCancelar.hidden = true;
    mensagemErro.hidden = true;
}

// Evento de envio do formulário
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        let nome = inputNome.value;
        let idade = Number(inputIdade.value);
        let altura = Number(inputAltura.value);
        let peso = Number(inputPeso.value);

        if (
            inputIdade.value === "" ||
            inputAltura.value === "" ||
            inputPeso.value === ""
        ) {
            throw new Error("Preencha todos os campos!");
        }

        if (pessoaEditando === null) {

            cadastrarPessoa(nome, idade, altura, peso);

        } else {

            verificarPessoa(nome, idade, altura, peso);

            let pessoa = pessoas.find(function(p) {
                return p.id === pessoaEditando;
            });

            pessoa.nome = nome.trim();
            pessoa.idade = idade;
            pessoa.altura = altura;
            pessoa.peso = peso;
            pessoa.imc = calcularIMC(peso, altura);

            atualizarTabela();
        }

        cancelarEdicao();

    } catch (erro) {

        mensagemErro.textContent = erro.message;
        mensagemErro.hidden = false;
    }
});

// Evento do botão cancelar
botaoCancelar.addEventListener("click", function() {
    cancelarEdicao();
});