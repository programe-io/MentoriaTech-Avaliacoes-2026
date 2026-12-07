
const form = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const erro = document.getElementById("erro");
const tituloForm = document.getElementById("titulo-form");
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
        return {
            nome: "Abaixo do peso",
            classe: "abaixo"
        };
    }

    if (imc < 25) {
        return {
            nome: "Peso normal",
            classe: "normal"
        };
    }

    if (imc < 30) {
        return {
            nome: "Sobrepeso",
            classe: "sobrepeso"
        };
    }

    return {
        nome: "Obesidade",
        classe: "obesidade"
    };
}

// Exibe mensagens de erro
function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.hidden = false;
}

// Limpa mensagens de erro
function limparErro() {
    erro.textContent = "";
    erro.hidden = true;
}

// Valida os dados
function validarDados(nome, idade, altura, peso) {
    if (!nome.trim()) {
        return "Informe o nome da pessoa.";
    }

    if (nome.length > 50) {
        return "O nome deve ter no máximo 50 caracteres.";
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        return "Informe uma idade entre 1 e 120 anos.";
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        return "Informe uma altura entre 0,5 e 2,5 metros.";
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        return "Informe um peso entre 2 e 500 kg.";
    }

    return null;
}

// Atualiza a tabela
function atualizarTabela() {
    tabela.innerHTML = "";

    if (pessoas.length === 0) {
        const linha = document.createElement("tr");
        const coluna = document.createElement("td");

        coluna.colSpan = 7;
        coluna.className = "vazio";
        coluna.textContent = "Nenhuma pessoa cadastrada.";

        linha.appendChild(coluna);
        tabela.appendChild(linha);

        return;
    }

    pessoas.forEach((pessoa, indice) => {
        const linha = document.createElement("tr");

        if (indice === indiceEdicao) {
            linha.classList.add("em-edicao");
        }

        const imc = calcularIMC(pessoa.peso, pessoa.altura);
        const classificacao = classificarIMC(imc);

        const dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            imc.toFixed(2)
        ];

        dados.forEach(valor => {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        // Classificação
        const colunaClassificacao = document.createElement("td");
        const selo = document.createElement("span");

        selo.className = `selo ${classificacao.classe}`;
        selo.textContent = classificacao.nome;

        colunaClassificacao.appendChild(selo);
        linha.appendChild(colunaClassificacao);

        // Botões de ação
        const colunaAcoes = document.createElement("td");
        colunaAcoes.className = "acoes";

        const btnEditar = document.createElement("button");
        btnEditar.type = "button";
        btnEditar.textContent = "Editar";

        btnEditar.addEventListener("click", () => {
            editarPessoa(indice);
        });

        const btnRemover = document.createElement("button");
        btnRemover.type = "button";
        btnRemover.textContent = "Excluir";
        btnRemover.className = "remover";

        btnRemover.addEventListener("click", () => {
            removerPessoa(indice);
        });

        colunaAcoes.appendChild(btnEditar);
        colunaAcoes.appendChild(btnRemover);

        linha.appendChild(colunaAcoes);
        tabela.appendChild(linha);
    });
}

// Cadastra ou atualiza uma pessoa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    limparErro();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    const mensagemErro = validarDados(
        nome,
        idade,
        altura,
        peso
    );

    if (mensagemErro) {
        mostrarErro(mensagemErro);
        return;
    }

    const pessoa = {
        nome,
        idade,
        altura,
        peso
    };

    if (indiceEdicao === null) {
        pessoas.push(pessoa);
    } else {
        pessoas[indiceEdicao] = pessoa;
    }

    limparFormulario();
    atualizarTabela();
});

// Edita uma pessoa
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

    atualizarTabela();

    inputNome.focus();
}

// Remove uma pessoa
function removerPessoa(indice) {
    const confirmar = confirm(
        "Tem certeza que deseja excluir esta pessoa?"
    );

    if (!confirmar) {
        return;
    }

    pessoas.splice(indice, 1);

    if (indiceEdicao === indice) {
        limparFormulario();
    } else if (
        indiceEdicao !== null &&
        indiceEdicao > indice
    ) {
        indiceEdicao--;
    }

    atualizarTabela();
}

// Limpa o formulário
function limparFormulario() {
    form.reset();

    indiceEdicao = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    limparErro();
}

// Botão cancelar
btnCancelar.addEventListener("click", function() {
    limparFormulario();
    atualizarTabela();
});

// Inicializa a tabela
atualizarTabela();
