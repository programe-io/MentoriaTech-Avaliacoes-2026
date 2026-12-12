const chavePessoas = "pessoas";

let pessoas = [];
let contadorCodigo = 0;
let idEmEdicao = null;

function gerarCodigo() {
    return ++contadorCodigo;
}

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const tituloForm = document.getElementById("titulo-form");
const mensagemDeErro = document.getElementById("erro");
const tabelaPessoas = document.getElementById("tabela-pessoas");

/* ---------- Regras de negócio ---------- */

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
    if (imc < 25) return { texto: "Peso normal", classe: "normal" };
    if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
    if (imc < 35) return { texto: "Obesidade grau I", classe: "obesidade" };
    if (imc < 40) return { texto: "Obesidade grau II", classe: "obesidade" };
    return { texto: "Obesidade grau III", classe: "obesidade" };
}

function formatar(valor, casas) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

/* ---------- Armazenamento ---------- */

function salvar() {
    try {
        localStorage.setItem(chavePessoas, JSON.stringify(pessoas));
    } catch (erro) {
        console.error("Não foi possível salvar os dados:", erro);
    }
}

function carregarPessoas() {
    try {
        const texto = localStorage.getItem(chavePessoas);
        if (texto === null) return [];

        const dados = JSON.parse(texto);
        if (Array.isArray(dados)) return dados;
        throw new Error("Formato inválido");
    } catch (erro) {
        console.error("Não foi possível carregar os dados salvos:", erro);
        return [];
    }
}

function ajustarContador() {
    let maior = 0;
    pessoas.forEach(function (pessoa) {
        if (pessoa.id > maior) maior = pessoa.id;
    });
    contadorCodigo = maior;
}

/* ---------- Tabela ---------- */

function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.dataset.acao = acao;
    if (classe) botao.classList.add(classe);
    return botao;
}

function criarLinha(pessoa) {
    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;
    if (pessoa.id === idEmEdicao) tr.classList.add("em-edicao");

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
    tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));
    tr.appendChild(criarCelula(formatar(imc, 1)));

    const tdClassificacao = document.createElement("td");
    const selo = document.createElement("span");
    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;
    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    const tdAcoes = document.createElement("td");
    tdAcoes.classList.add("acoes");
    tdAcoes.appendChild(criarBotao("Editar", "editar"));
    tdAcoes.appendChild(criarBotao("Remover", "remover", "remover"));
    tr.appendChild(tdAcoes);

    return tr;
}

function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 7;
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessoa cadastrada ainda";
        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);
        return;
    }

    pessoas.forEach(function (pessoa) {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}

/* ---------- Formulário ---------- */

function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };
}

function validarDados(dados) {
    if (dados.nome.length < 2) {
        return "Informe o nome com no mínimo duas letras.";
    }
    if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
        return "A idade deve ser um número inteiro entre 1 e 120.";
    }
    if (!(dados.altura >= 0.5 && dados.altura <= 2.5)) {
        return "A altura deve estar entre 0,50 m e 2,50 m.";
    }
    if (!(dados.peso >= 2 && dados.peso <= 500)) {
        return "O peso deve estar entre 2 kg e 500 kg.";
    }
    return "";
}

function mostrarErro(texto) {
    mensagemDeErro.textContent = texto;
    mensagemDeErro.hidden = false;
}

function limparErro() {
    mensagemDeErro.textContent = "";
    mensagemDeErro.hidden = true;
}

function adicionarPessoa(dados) {
    pessoas.push({
        id: gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso
    });
}

function atualizarPessoa(id, dados) {
    const pessoa = pessoas.find(function (item) {
        return item.id === id;
    });
    if (!pessoa) return;

    pessoa.nome = dados.nome;
    pessoa.idade = dados.idade;
    pessoa.altura = dados.altura;
    pessoa.peso = dados.peso;
}

function marcarCamposInvalidos(dados) {
    inputNome.classList.toggle("invalido", dados.nome.length < 2);
    inputIdade.classList.toggle(
        "invalido",
        !Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120
    );
    inputAltura.classList.toggle(
        "invalido",
        !(dados.altura >= 0.5 && dados.altura <= 2.5)
    );
    inputPeso.classList.toggle(
        "invalido",
        !(dados.peso >= 2 && dados.peso <= 500)
    );
}

function limparMarcacoes() {
    [inputNome, inputIdade, inputAltura, inputPeso].forEach(function (input) {
        input.classList.remove("invalido");
    });
}

/* ---------- Edição e remoção ---------- */

function iniciarEdicao(id) {
    const pessoa = pessoas.find(function (item) {
        return item.id === id;
    });
    if (!pessoa) return;

    idEmEdicao = id;
    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = "Editando pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    limparErro();
    limparMarcacoes();
    render();
    inputNome.focus();
}

function encerrarEdicao() {
    idEmEdicao = null;
    formPessoa.reset();
    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;
    limparErro();
    limparMarcacoes();
}

function removerPessoa(id) {
    pessoas = pessoas.filter(function (item) {
        return item.id !== id;
    });
    salvar();

    if (idEmEdicao === id) encerrarEdicao();
    render();
}

/* ---------- Eventos ---------- */

function enviarFormulario(e) {
    e.preventDefault();

    const dados = lerFormulario();
    const erro = validarDados(dados);

    if (erro !== "") {
        mostrarErro(erro);
        marcarCamposInvalidos(dados);
        return;
    }

    limparErro();
    limparMarcacoes();

    if (idEmEdicao !== null) {
        atualizarPessoa(idEmEdicao, dados);
        encerrarEdicao();
    } else {
        adicionarPessoa(dados);
        formPessoa.reset();
    }

    salvar();
    inputNome.focus();
    render();
}

btnSalvar.addEventListener("click", enviarFormulario);

formPessoa.addEventListener("submit", function (e) {
    e.preventDefault();
});

btnCancelar.addEventListener("click", function () {
    encerrarEdicao();
    render();
});

tabelaPessoas.addEventListener("click", function (e) {
    const botao = e.target.closest("button[data-acao]");
    if (!botao) return;

    const linha = botao.closest("tr");
    const id = Number(linha.dataset.id);

    if (botao.dataset.acao === "editar") iniciarEdicao(id);
    if (botao.dataset.acao === "remover") removerPessoa(id);
});

/* ---------- Inicialização ---------- */

pessoas = carregarPessoas();
ajustarContador();
render();