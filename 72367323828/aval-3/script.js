
// Elementos do HTML
const form = document.getElementById("form-pessoa");
const nomeInput = document.getElementById("input-nome");
const idadeInput = document.getElementById("input-idade");
const alturaInput = document.getElementById("input-altura");
const pesoInput = document.getElementById("input-peso");

const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");
const tituloForm = document.getElementById("titulo-form");

const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

// Lista de pessoas cadastradas
let pessoas = [];
let indiceEdicao = null;

// Calcular IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificação do IMC (referência para adultos)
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

// Mostrar mensagem de erro
function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.hidden = false;
}

// Limpar formulário
function limparFormulario() {
    form.reset();

    indiceEdicao = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    erro.hidden = true;
}

// Renderizar tabela
function atualizarTabela() {
    tabela.innerHTML = "";

    pessoas.forEach((pessoa, index) => {
        const linha = document.createElement("tr");

        const dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            pessoa.imc.toFixed(2),
            pessoa.classificacao
        ];

        dados.forEach(dado => {
            const coluna = document.createElement("td");
            coluna.textContent = dado;
            linha.appendChild(coluna);
        });

        // Coluna de ações
        const colunaAcoes = document.createElement("td");

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.type = "button";
        btnEditar.onclick = () => editarPessoa(index);

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.type = "button";
        btnExcluir.className = "secundario";
        btnExcluir.onclick = () => excluirPessoa(index);

        colunaAcoes.appendChild(btnEditar);
        colunaAcoes.appendChild(btnExcluir);

        linha.appendChild(colunaAcoes);
        tabela.appendChild(linha);
    });
}

// Cadastrar ou atualizar pessoa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = nomeInput.value.trim();
    const idade = Number(idadeInput.value);
    const altura = Number(alturaInput.value);
    const peso = Number(pesoInput.value);

    // Validar informações
    if (!nome || !idadeInput.value || !alturaInput.value || !pesoInput.value) {
        mostrarErro("Preencha todos os campos!");
        return;
    }

    if (idade < 1 || idade > 120 || !Number.isInteger(idade)) {
        mostrarErro("Informe uma idade válida.");
        return;
    }

    if (altura < 0.5 || altura > 2.5) {
        mostrarErro("Informe uma altura válida.");
        return;
    }

    if (peso < 2 || peso > 500) {
        mostrarErro("Informe um peso válido.");
        return;
    }

    const imc = calcularIMC(peso, altura);
    const classificacao = classificarIMC(imc);

    const pessoa = {
        nome,
        idade,
        altura,
        peso,
        imc,
        classificacao
    };

    // Verificar se está editando
    if (indiceEdicao !== null) {
        pessoas[indiceEdicao] = pessoa;
    } else {
        pessoas.push(pessoa);
    }

    atualizarTabela();
    limparFormulario();
});

// Editar pessoa
function editarPessoa(index) {
    const pessoa = pessoas[index];

    nomeInput.value = pessoa.nome;
    idadeInput.value = pessoa.idade;
    alturaInput.value = pessoa.altura;
    pesoInput.value = pessoa.peso;

    indiceEdicao = index;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    erro.hidden = true;
}

// Excluir pessoa
function excluirPessoa(index) {
    const confirmar = confirm("Deseja realmente excluir este cadastro?");

    if (confirmar) {
        pessoas.splice(index, 1);
        atualizarTabela();

        if (indiceEdicao === index) {
            limparFormulario();
        } else if (indiceEdicao !== null && indiceEdicao > index) {
            indiceEdicao--;
        }
    }
}

// Cancelar edição
btnCancelar.addEventListener("click", limparFormulario);
