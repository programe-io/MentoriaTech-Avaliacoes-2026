
// Lista para guardar as pessoas cadastradas
let pessoas = [];
let pessoaEditando = null;

// Pegando os elementos do HTML
const formulario = document.getElementById("form-pessoa");
const nome = document.getElementById("input-nome");
const idade = document.getElementById("input-idade");
const altura = document.getElementById("input-altura");
const peso = document.getElementById("input-peso");

const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

const titulo = document.getElementById("titulo-form");
const botaoSalvar = document.getElementById("btn-salvar");
const botaoCancelar = document.getElementById("btn-cancelar");

// Função para calcular o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Função para classificar o IMC
function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else {
        return "Obesidade";
    }
}

// Função para mostrar as pessoas na tabela
function mostrarPessoas() {
    tabela.innerHTML = "";

    if (pessoas.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td colspan="7" class="vazio">
                    Nenhuma pessoa cadastrada.
                </td>
            </tr>
        `;
        return;
    }

    pessoas.forEach(function(pessoa, indice) {
        let classe = "normal";

        if (pessoa.imc < 18.5) {
            classe = "abaixo";
        } else if (pessoa.imc < 25) {
            classe = "normal";
        } else if (pessoa.imc < 30) {
            classe = "sobrepeso";
        } else {
            classe = "obesidade";
        }

        tabela.innerHTML += `
            <tr class="${pessoaEditando === indice ? "em-edicao" : ""}">
                <td>${pessoa.nome}</td>
                <td>${pessoa.idade}</td>
                <td>${pessoa.altura.toFixed(2)} m</td>
                <td>${pessoa.peso.toFixed(1)} kg</td>
                <td>${pessoa.imc.toFixed(2)}</td>
                <td>
                    <span class="selo ${classe}">
                        ${pessoa.classificacao}
                    </span>
                </td>
                <td class="acoes">
                    <button onclick="editarPessoa(${indice})">Editar</button>
                    <button class="remover" onclick="removerPessoa(${indice})">Excluir</button>
                </td>
            </tr>
        `;
    });
}

// Função para cadastrar uma pessoa
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    let nomePessoa = nome.value.trim();
    let idadePessoa = Number(idade.value);
    let alturaPessoa = Number(altura.value);
    let pesoPessoa = Number(peso.value);

    // Verificando os dados
    if (
        nomePessoa === "" ||
        !Number.isInteger(idadePessoa) ||
        idadePessoa < 1 || idadePessoa > 120 ||
        alturaPessoa < 0.5 || alturaPessoa > 2.5 ||
        pesoPessoa < 2 || pesoPessoa > 500
    ) {
        erro.textContent = "Preencha todos os campos corretamente.";
        erro.hidden = false;
        return;
    }

    // Calculando o IMC
    let imc = calcularIMC(pesoPessoa, alturaPessoa);
    let classificacao = classificarIMC(imc);

    let pessoa = {
        nome: nomePessoa,
        idade: idadePessoa,
        altura: alturaPessoa,
        peso: pesoPessoa,
        imc: imc,
        classificacao: classificacao
    };

    // Verificando se está editando ou cadastrando
    if (pessoaEditando === null) {
        pessoas.push(pessoa);
    } else {
        pessoas[pessoaEditando] = pessoa;
        pessoaEditando = null;
    }

    erro.hidden = true;
    formulario.reset();

    titulo.textContent = "Nova pessoa";
    botaoSalvar.textContent = "Salvar";
    botaoCancelar.hidden = true;

    mostrarPessoas();
});

// Função para editar uma pessoa
function editarPessoa(indice) {
    let pessoa = pessoas[indice];

    nome.value = pessoa.nome;
    idade.value = pessoa.idade;
    altura.value = pessoa.altura;
    peso.value = pessoa.peso;

    pessoaEditando = indice;

    titulo.textContent = "Editar pessoa";
    botaoSalvar.textContent = "Atualizar";
    botaoCancelar.hidden = false;

    mostrarPessoas();
}

// Função para excluir uma pessoa
function removerPessoa(indice) {
    pessoas.splice(indice, 1);

    if (pessoaEditando === indice) {
        cancelarEdicao();
    } else if (pessoaEditando !== null && pessoaEditando > indice) {
        pessoaEditando--;
    }

    mostrarPessoas();
}

// Função para cancelar a edição
function cancelarEdicao() {
    pessoaEditando = null;

    formulario.reset();

    titulo.textContent = "Nova pessoa";
    botaoSalvar.textContent = "Salvar";
    botaoCancelar.hidden = true;

    erro.hidden = true;

    mostrarPessoas();
}

// Evento do botão cancelar
botaoCancelar.addEventListener("click", cancelarEdicao);

// Mostrar a tabela ao abrir a página
mostrarPessoas();
