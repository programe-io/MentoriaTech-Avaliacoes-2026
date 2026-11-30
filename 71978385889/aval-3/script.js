
let contadorCodigo = 0;

function gerarCodigo() {
    return ++contadorCodigo;
}

let pessoas = [
    // { id: gerarCodigo(), nome: "Maria Silva", idade: 30, altura: 1.65, peso: 68.5 },
    // { id: gerarCodigo(), nome: "João Souza", idade: 45, altura: 1.80, peso: 95.2 },
];

const tabelaPessoas = document.getElementById("tabela-pessoas");

// Criar célula
function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

// Criar linha
function criarLinha(pessoa) {
    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;

    tr.appendChild(criarCelula(pessoa.id));
    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(pessoa.altura));
    tr.appendChild(criarCelula(pessoa.peso));

    const tdAcoes = document.createElement("td");

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.onclick = function() {
        excluirPessoa(pessoa.id);
    };

    tdAcoes.appendChild(botaoExcluir);
    tr.appendChild(tdAcoes);

    return tr;
}

// Listar pessoas
function listarPessoas() {
    tabelaPessoas.innerHTML = "";

    pessoas.forEach(pessoa => {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}

// Cadastrar pessoa
function cadastrarPessoa(nome, idade, altura, peso) {

    if (!nome || nome.trim().length < 3) {
        alert("Informe um nome válido.");
        return;
    }

    if (idade <= 0 || altura <= 0 || peso <= 0) {
        alert("Informe dados válidos.");
        return;
    }

    const novaPessoa = {
        id: gerarCodigo(),
        nome: nome.trim(),
        idade: Number(idade),
        altura: Number(altura),
        peso: Number(peso)
    };

    pessoas.push(novaPessoa);

    listarPessoas();

    alert("Pessoa cadastrada com sucesso!");
}

// Excluir pessoa
function excluirPessoa(id) {

    pessoas = pessoas.filter(pessoa => pessoa.id !== id);

    listarPessoas();

    alert("Pessoa excluída com sucesso!");
}

// Buscar pessoa
function buscarPessoa(id) {

    const pessoa = pessoas.find(p => p.id === Number(id));

    if (!pessoa) {
        alert("Pessoa não encontrada.");
        return null;
    }

    return pessoa;
}

// Inicializar tabela
listarPessoas();
