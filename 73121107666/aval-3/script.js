
// Elementos do HTML
const form = document.getElementById("form-pessoa");
const tituloForm = document.getElementById("titulo-form");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const tabelaPessoas = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

// Lista de pessoas cadastradas
let pessoas = [];
let indiceEdicao = null;

// Calcula o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classifica o IMC
function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Peso normal";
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

// Exibe mensagens de erro
function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.hidden = false;
}

// Esconde mensagens de erro
function esconderErro() {
    erro.textContent = "";
    erro.hidden = true;
}

// Limpa o formulário
function limparFormulario() {
    form.reset();
    esconderErro();

    indiceEdicao = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;
}

// Valida os campos
function validarFormulario(nome, idade, altura, peso) {
    if (!nome.trim()) {
        mostrarErro("Digite o nome da pessoa.");
        return false;
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        mostrarErro("Digite uma idade entre 1 e 120 anos.");
        return false;
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        mostrarErro("Digite uma altura entre 0,5 e 2,5 metros.");
        return false;
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        mostrarErro("Digite um peso entre 2 e 500 kg.");
        return false;
    }

    return true;
}

// Cadastra ou atualiza uma pessoa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    esconderErro();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    if (!validarFormulario(nome, idade, altura, peso)) {
        return;
    }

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

    atualizarTabela();
    limparFormulario();
});

// Atualiza a tabela
function atualizarTabela() {
    tabelaPessoas.innerHTML = "";

    pessoas.forEach(function(pessoa, indice) {
        const linha = document.createElement("tr");

        const valores = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            pessoa.imc.toFixed(2),
            pessoa.classificacao
        ];

        valores.forEach(function(valor) {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        // Coluna de ações
        const colunaAcoes = document.createElement("td");

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.type = "button";
        btnEditar.classList.add("secundario");

        btnEditar.addEventListener("click", function() {
            editarPessoa(indice);
        });

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.type = "button";

        btnExcluir.addEventListener("click", function() {
            excluirPessoa(indice);
        });

        colunaAcoes.appendChild(btnEditar);
        colunaAcoes.appendChild(btnExcluir);

        linha.appendChild(colunaAcoes);
        tabelaPessoas.appendChild(linha);
    });
}

// Editar pessoa
function editarPessoa(indice) {
    const pessoa = pessoas[indice];

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    indiceEdicao = indice;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    esconderErro();

    form.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Excluir pessoa
function excluirPessoa(indice) {
    const confirmar = confirm(
        "Tem certeza que deseja excluir esta pessoa?"
    );

    if (confirmar) {
        pessoas.splice(indice, 1);

        if (indiceEdicao === indice) {
            limparFormulario();
        } else if (indiceEdicao !== null && indiceEdicao > indice) {
            indiceEdicao--;
        }

        atualizarTabela();
    }
}

// Botão cancelar
btnCancelar.addEventListener("click", function() {
    limparFormulario();
});
