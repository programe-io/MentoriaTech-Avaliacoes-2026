const form = document.getElementById("form-pessoa");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabelaPessoas = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

// Lista de pessoas cadastradas
let pessoas = [];

// Identifica se estamos editando alguém
let indiceEdicao = null;

// Calcula o IMC
function calcularIMC(altura, peso) {
    return peso / (altura * altura);
}

// Retorna a classificação do IMC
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

// Exibe mensagem de erro
function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.hidden = false;
}

// Limpa mensagem de erro
function limparErro() {
    erro.textContent = "";
    erro.hidden = true;
}

// Limpa os campos do formulário
function limparFormulario() {
    form.reset();
    limparErro();

    indiceEdicao = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;
}

// Renderiza a tabela
function renderizarTabela() {
    tabelaPessoas.innerHTML = "";

    pessoas.forEach((pessoa, indice) => {
        const linha = document.createElement("tr");

        const imc = calcularIMC(pessoa.altura, pessoa.peso);
        const classificacao = classificarIMC(imc);

        const valores = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            imc.toFixed(2),
            classificacao
        ];

        valores.forEach(valor => {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        // Coluna de ações
        const colunaAcoes = document.createElement("td");

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.type = "button";
        btnEditar.addEventListener("click", () => editarPessoa(indice));

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.type = "button";
        btnExcluir.classList.add("secundario");

        btnExcluir.addEventListener("click", () => excluirPessoa(indice));

        colunaAcoes.appendChild(btnEditar);
        colunaAcoes.appendChild(btnExcluir);

        linha.appendChild(colunaAcoes);

        tabelaPessoas.appendChild(linha);
    });
}

// Validação dos dados
function validarDados(nome, idade, altura, peso) {
    if (!nome.trim()) {
        mostrarErro("Informe o nome da pessoa.");
        return false;
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        mostrarErro("Informe uma idade entre 1 e 120 anos.");
        return false;
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        mostrarErro("Informe uma altura entre 0,5 e 2,5 metros.");
        return false;
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        mostrarErro("Informe um peso entre 2 e 500 kg.");
        return false;
    }

    return true;
}

// Cadastrar ou atualizar pessoa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    limparErro();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    if (!validarDados(nome, idade, altura, peso)) {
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

    renderizarTabela();
    limparFormulario();
});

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

    limparErro();

    inputNome.focus();
}

// Excluir pessoa
function excluirPessoa(indice) {
    const confirmar = confirm(
        "Tem certeza que deseja excluir esta pessoa?"
    );

    if (!confirmar) {
        return;
    }

    pessoas.splice(indice, 1);

    // Cancela a edição caso a pessoa editada seja excluída
    if (indiceEdicao === indice) {
        limparFormulario();
    } else if (indiceEdicao !== null && indice < indiceEdicao) {
        indiceEdicao--;
    }

    renderizarTabela();
}

// Cancelar edição
btnCancelar.addEventListener("click", function() {
    limparFormulario();
});

// Inicializa a tabela
renderizarTabela();

