
const pessoas = [];

let pessoaEditando = null;

// Elementos HTML
const formulario = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const btnCancelar = document.getElementById("btn-cancelar");
const btnSalvar = document.getElementById("btn-salvar");
const tituloForm = document.getElementById("titulo-form");

// Validar os dados
function validarPessoa(nome, idade, altura, peso) {
    if (nome.trim().length < 3) {
        throw new Error("Digite um nome válido.");
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        throw new Error("Digite uma idade válida.");
    }

    if (altura < 0.5 || altura > 2.5) {
        throw new Error("Digite uma altura válida.");
    }

    if (peso < 2 || peso > 500) {
        throw new Error("Digite um peso válido.");
    }
}

// Calcular IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificar IMC (referência para adultos)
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

// Cadastrar pessoa
function cadastrarPessoa(pessoa) {
    pessoas.push(pessoa);
}

// Atualizar pessoa
function atualizarPessoa(indice, pessoa) {
    pessoas[indice] = pessoa;
}

// Excluir pessoa
function excluirPessoa(indice) {
    pessoas.splice(indice, 1);
    renderizarTabela();
}

// Mostrar pessoas na tabela
function renderizarTabela() {
    tabela.innerHTML = "";

    pessoas.forEach((pessoa, indice) => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${pessoa.nome}</td>
            <td>${pessoa.idade}</td>
            <td>${pessoa.altura.toFixed(2)} m</td>
            <td>${pessoa.peso.toFixed(1)} kg</td>
            <td>${pessoa.imc.toFixed(2)}</td>
            <td>${pessoa.classificacao}</td>
            <td>
                <button onclick="editarPessoa(${indice})">Editar</button>
                <button onclick="excluirPessoa(${indice})">Excluir</button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

// Editar pessoa
function editarPessoa(indice) {
    const pessoa = pessoas[indice];

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    pessoaEditando = indice;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;
}

// Cancelar edição
function cancelarEdicao() {
    formulario.reset();

    pessoaEditando = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    erro.hidden = true;
}

// Salvar formulário
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    try {
        const nome = inputNome.value.trim();
        const idade = Number(inputIdade.value);
        const altura = Number(inputAltura.value);
        const peso = Number(inputPeso.value);

        validarPessoa(nome, idade, altura, peso);

        const imc = calcularIMC(peso, altura);

        const pessoa = {
            nome,
            idade,
            altura,
            peso,
            imc,
            classificacao: classificarIMC(imc)
        };

        if (pessoaEditando === null) {
            cadastrarPessoa(pessoa);
        } else {
            atualizarPessoa(pessoaEditando, pessoa);
        }

        renderizarTabela();
        cancelarEdicao();

    } catch (excecao) {
        erro.textContent = excecao.message;
        erro.hidden = false;
    }
});

// Botão cancelar
btnCancelar.addEventListener("click", cancelarEdicao);
