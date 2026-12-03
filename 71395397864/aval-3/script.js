
let pessoas = [];
let indiceEdicao = -1;

const formulario = document.getElementById("form-pessoa");
const campoNome = document.getElementById("nome");
const campoIdade = document.getElementById("idade");
const campoAltura = document.getElementById("altura");
const campoPeso = document.getElementById("peso");

const tabela = document.getElementById("tabela-pessoas");
const mensagemVazia = document.getElementById("mensagem-vazia");
const erro = document.getElementById("erro");

const totalPessoas = document.getElementById("total-pessoas");
const ultimoImc = document.getElementById("ultimo-imc");

const btnCancelar = document.getElementById("btn-cancelar");
const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");

// CALCULAR CLASSIFICAÇÃO

function calcularClassificacao(imc, idade) {

    // As faixas tradicionais abaixo são referências para adultos.
    // Para menores de 20 anos, a avaliação depende da idade e do sexo.

    if (idade < 20) {
        return "Avaliação por idade";
    }

    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Peso normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else {
        return "Obesidade";
    }
}

// LIMPAR FORMULÁRIO

function limparCampos() {

    formulario.reset();

    erro.textContent = "";

    indiceEdicao = -1;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar cadastro";

    campoNome.focus();
}

// CADASTRAR OU ATUALIZAR

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    erro.textContent = "";

    const nome = campoNome.value.trim();
    const idade = Number(campoIdade.value);
    const altura = Number(campoAltura.value);
    const peso = Number(campoPeso.value);

    if (!nome) {
        erro.textContent = "Informe o nome da pessoa!";
        return;
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        erro.textContent = "Informe uma idade válida entre 1 e 120 anos!";
        return;
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        erro.textContent = "Informe uma altura entre 0,5 e 2,5 metros!";
        return;
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        erro.textContent = "Informe um peso entre 2 e 500 kg!";
        return;
    }

    const imc = peso / (altura * altura);

    const classificacao = calcularClassificacao(imc, idade);

    const pessoa = {
        nome,
        idade,
        altura,
        peso,
        imc,
        classificacao
    };

    if (indiceEdicao === -1) {

        pessoas.push(pessoa);

        alert("Cadastro realizado com sucesso!");

    } else {

        pessoas[indiceEdicao] = pessoa;

        alert("Cadastro atualizado com sucesso!");
    }

    atualizarTabela();
    limparCampos();
});

// ATUALIZAR TABELA

function atualizarTabela() {

    tabela.innerHTML = "";

    pessoas.forEach(function(pessoa, indice) {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${escaparHTML(pessoa.nome)}</td>
            <td>${pessoa.idade}</td>
            <td>${pessoa.altura.toFixed(2)} m</td>
            <td>${pessoa.peso.toFixed(1)} kg</td>
            <td>${pessoa.imc.toFixed(2)}</td>
            <td>${pessoa.classificacao}</td>
            <td>
                <button class="btn-editar" onclick="editarPessoa(${indice})">
                    Editar
                </button>

                <button class="btn-excluir" onclick="excluirPessoa(${indice})">
                    Excluir
                </button>
            </td>
        `;

        tabela.appendChild(linha);
    });

    mensagemVazia.style.display =
        pessoas.length === 0 ? "block" : "none";

    totalPessoas.textContent = pessoas.length;

    ultimoImc.textContent = pessoas.length > 0
        ? pessoas[pessoas.length - 1].imc.toFixed(2)
        : "--";
}

// PROTEGER TEXTO EXIBIDO NA TABELA

function escaparHTML(texto) {

    return texto.replace(/[&<>"']/g, function(caractere) {

        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return caracteres[caractere];
    });
}

// EDITAR PESSOA

function editarPessoa(indice) {

    const pessoa = pessoas[indice];

    campoNome.value = pessoa.nome;
    campoIdade.value = pessoa.idade;
    campoAltura.value = pessoa.altura;
    campoPeso.value = pessoa.peso;

    indiceEdicao = indice;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar cadastro";

    erro.textContent = "";

    campoNome.focus();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// EXCLUIR PESSOA

function excluirPessoa(indice) {

    const confirmacao = confirm(
        "Deseja realmente excluir este cadastro?"
    );

    if (!confirmacao) {
        return;
    }

    pessoas.splice(indice, 1);

    if (indiceEdicao === indice) {
        limparCampos();
    } else if (indiceEdicao > indice) {
        indiceEdicao--;
    }

    atualizarTabela();

    alert("Cadastro excluído com sucesso!");
}

// CANCELAR

btnCancelar.addEventListener("click", function() {

    limparCampos();

});

// INICIAR

atualizarTabela();
