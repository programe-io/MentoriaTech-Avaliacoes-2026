
let pessoas = [];
let codigoAtual = 1;
let pessoaEditando = null;

// Elementos do HTML
const formulario = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");
const campoNome = document.getElementById("input-nome");
const campoIdade = document.getElementById("input-idade");
const campoAltura = document.getElementById("input-altura");
const campoPeso = document.getElementById("input-peso");
const mensagemErro = document.getElementById("erro");
const btnCancelar = document.getElementById("btn-cancelar");

// Validar os dados
function validarPessoa(nome, idade, altura, peso) {

    if (nome.trim().length < 3) {
        throw new Error("Digite um nome válido.");
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        throw new Error("Digite uma idade entre 1 e 120 anos.");
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        throw new Error("Digite uma altura válida.");
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        throw new Error("Digite um peso válido.");
    }
}

// Calcular o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificar o IMC
function classificarIMC(imc) {

    if (imc < 18.5) {
        return "Abaixo do peso";
    }

    if (imc < 25) {
        return "Faixa de referência";
    }

    if (imc < 30) {
        return "Acima da faixa de referência";
    }

    return "IMC elevado";
}

// Salvar pessoa
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        const nome = campoNome.value;
        const idade = Number(campoIdade.value);
        const altura = Number(campoAltura.value);
        const peso = Number(campoPeso.value);

        validarPessoa(nome, idade, altura, peso);

        if (pessoaEditando === null) {

            const novaPessoa = {
                codigo: codigoAtual++,
                nome: nome.trim(),
                idade: idade,
                altura: altura,
                peso: peso
            };

            pessoas.push(novaPessoa);

        } else {

            const pessoa = pessoas.find(
                item => item.codigo === pessoaEditando
            );

            if (pessoa) {
                pessoa.nome = nome.trim();
                pessoa.idade = idade;
                pessoa.altura = altura;
                pessoa.peso = peso;
            }

        }

        limparFormulario();
        listarPessoas();

    } catch (erro) {

        mensagemErro.textContent = erro.message;
        mensagemErro.hidden = false;

    }

});

// Listar pessoas
function listarPessoas() {

    tabela.innerHTML = "";

    pessoas.forEach(pessoa => {

        const imc = calcularIMC(pessoa.peso, pessoa.altura);
        const classificacao = classificarIMC(imc);

        const linha = document.createElement("tr");

        const valores = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            imc.toFixed(2),
            classificacao
        ];

        valores.forEach(valor => {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        const acoes = document.createElement("td");

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.className = "acao-editar";
        btnEditar.addEventListener("click", () => {
            editarPessoa(pessoa.codigo);
        });

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "acao-excluir";
        btnExcluir.addEventListener("click", () => {
            excluirPessoa(pessoa.codigo);
        });

        acoes.appendChild(btnEditar);
        acoes.appendChild(btnExcluir);

        linha.appendChild(acoes);
        tabela.appendChild(linha);

    });

}

// Editar pessoa
function editarPessoa(codigo) {

    const pessoa = pessoas.find(
        item => item.codigo === codigo
    );

    if (!pessoa) return;

    campoNome.value = pessoa.nome;
    campoIdade.value = pessoa.idade;
    campoAltura.value = pessoa.altura;
    campoPeso.value = pessoa.peso;

    pessoaEditando = codigo;

    document.getElementById("titulo-form").textContent =
        "Editar pessoa";

    document.getElementById("btn-salvar").textContent =
        "Atualizar";

    btnCancelar.hidden = false;

    mensagemErro.hidden = true;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Excluir pessoa
function excluirPessoa(codigo) {

    const confirmar = confirm(
        "Deseja realmente excluir esta pessoa?"
    );

    if (!confirmar) return;

    pessoas = pessoas.filter(
        item => item.codigo !== codigo
    );

    if (pessoaEditando === codigo) {
        limparFormulario();
    }

    listarPessoas();

}

// Limpar formulário
function limparFormulario() {

    formulario.reset();

    pessoaEditando = null;

    document.getElementById("titulo-form").textContent =
        "Nova pessoa";

    document.getElementById("btn-salvar").textContent =
        "Salvar";

    btnCancelar.hidden = true;

    mensagemErro.hidden = true;
}

// Cancelar edição
btnCancelar.addEventListener("click", limparFormulario);

// Iniciar tabela
listarPessoas();
