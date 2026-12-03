
let contadorCodigo = 0;

function gerarCodigo() {
    return ++contadorCodigo;
}

let pessoas = [
    { id: gerarCodigo(), nome: "Maria Silva", idade: 30, altura: 1.65, peso: 60 },
    { id: gerarCodigo(), nome: "João Souza", idade: 45, altura: 1.80, peso: 95 }
];

let pessoaEmEdicao = null;

// Elementos do HTML
const tabelaPessoas = document.getElementById("tabela-pessoas");
const formulario = document.getElementById("form-pessoa");
const campoNome = document.getElementById("input-nome");
const campoIdade = document.getElementById("input-idade");
const campoAltura = document.getElementById("input-altura");
const campoPeso = document.getElementById("input-peso");
const mensagemErro = document.getElementById("erro");
const tituloForm = document.getElementById("titulo-form");
const botaoSalvar = document.getElementById("btn-salvar");
const botaoCancelar = document.getElementById("btn-cancelar");

// Criar células
function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

// Funções de negócio

function calcularImc(peso, altura) {
    return peso / (altura * altura);
}

function classificarImc(imc) {
    if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
    if (imc < 25) return { texto: "Peso normal", classe: "normal" };
    if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
    if (imc < 35) return { texto: "Obesidade grau I", classe: "obesidade" };
    if (imc < 40) return { texto: "Obesidade grau II", classe: "obesidade" };
    return { texto: "Obesidade grau III", classe: "obesidade" };
}

function formatar(valor, casas = 2) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

// Criar linha da tabela
function criarLinha(pessoa) {
    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;

    if (pessoaEmEdicao === pessoa.id) {
        tr.classList.add("em-edicao");
    }

    const imc = calcularImc(pessoa.peso, pessoa.altura);
    const classificacao = classificarImc(imc);

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura)));
    tr.appendChild(criarCelula(formatar(pessoa.peso)));
    tr.appendChild(criarCelula(formatar(imc)));

    // Classificação do IMC
    const tdClassificacao = document.createElement("td");
    const selo = document.createElement("span");

    selo.className = "selo " + classificacao.classe;
    selo.textContent = classificacao.texto;

    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    // Botões de ações
    const tdAcoes = document.createElement("td");
    tdAcoes.className = "acoes";

    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.textContent = "Editar";

    botaoEditar.addEventListener("click", function() {
        editarPessoa(pessoa.id);
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "remover";

    botaoExcluir.addEventListener("click", function() {
        excluirPessoa(pessoa.id);
    });

    tdAcoes.appendChild(botaoEditar);
    tdAcoes.appendChild(botaoExcluir);

    tr.appendChild(tdAcoes);

    return tr;
}

// Exibir pessoas cadastradas
function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 7;
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessoa cadastrada ainda.";

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);

        return;
    }

    pessoas.forEach(function(pessoa) {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}

// Mostrar mensagem de erro
function mostrarErro(mensagem) {
    mensagemErro.textContent = mensagem;
    mensagemErro.hidden = false;
}

// Limpar mensagem de erro
function limparErro() {
    mensagemErro.textContent = "";
    mensagemErro.hidden = true;
}

// Cadastrar ou atualizar pessoa
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    limparErro();

    const nome = campoNome.value.trim();
    const idade = Number(campoIdade.value);
    const altura = Number(campoAltura.value);
    const peso = Number(campoPeso.value);

    // Validar os campos
    if (!nome || !campoIdade.value || !campoAltura.value || !campoPeso.value) {
        mostrarErro("Preencha todos os campos.");
        return;
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        mostrarErro("Informe uma idade válida.");
        return;
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        mostrarErro("Informe uma altura válida.");
        return;
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        mostrarErro("Informe um peso válido.");
        return;
    }

    // Atualizar pessoa
    if (pessoaEmEdicao !== null) {
        const pessoa = pessoas.find(function(p) {
            return p.id === pessoaEmEdicao;
        });

        pessoa.nome = nome;
        pessoa.idade = idade;
        pessoa.altura = altura;
        pessoa.peso = peso;

    } else {

        // Cadastrar nova pessoa
        const novaPessoa = {
            id: gerarCodigo(),
            nome: nome,
            idade: idade,
            altura: altura,
            peso: peso
        };

        pessoas.push(novaPessoa);
    }

    formulario.reset();
    cancelarEdicao();
});

// Editar pessoa
function editarPessoa(id) {
    const pessoa = pessoas.find(function(p) {
        return p.id === id;
    });

    if (!pessoa) return;

    pessoaEmEdicao = id;

    campoNome.value = pessoa.nome;
    campoIdade.value = pessoa.idade;
    campoAltura.value = pessoa.altura;
    campoPeso.value = pessoa.peso;

    tituloForm.textContent = "Editar pessoa";
    botaoSalvar.textContent = "Atualizar";
    botaoCancelar.hidden = false;

    limparErro();
    render();
}

// Excluir pessoa
function excluirPessoa(id) {
    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    if (pessoaEmEdicao === id) {
        formulario.reset();
        pessoaEmEdicao = null;
    }

    render();
    limparErro();
}

// Cancelar edição
function cancelarEdicao() {
    pessoaEmEdicao = null;

    tituloForm.textContent = "Nova pessoa";
    botaoSalvar.textContent = "Salvar";
    botaoCancelar.hidden = true;

    limparErro();
    render();
}

// Botão cancelar
botaoCancelar.addEventListener("click", function() {
    formulario.reset();
    cancelarEdicao();
});

// Inicializar tabela
render();
