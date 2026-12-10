/* ==========================================================
   Calculadora de IMC
   ========================================================== */

/* ---------- Referências do DOM ---------- */

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemDeErro = document.getElementById("erro");
const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

/* ---------- Estado da aplicação ---------- */

const chavePessoas = "pessoas";
let contadorCodigo = 0;
let pessoas = [];
let idEmEdicao = null; // null = cadastrando; número = editando essa pessoa

/* ---------- Identificador ---------- */

function gerarCodigo() {
    return ++contadorCodigo;
}

function ajustarContadorCodigo() {
    let maior = 0;
    pessoas.forEach((pessoa) => {
        if (pessoa.id > maior) {
            maior = pessoa.id;
        }
    });
    contadorCodigo = maior;
}

/* ---------- Persistência (localStorage) ---------- */

function salvar() {
    localStorage.setItem(chavePessoas, JSON.stringify(pessoas));
}

function carregarPessoas() {
    const texto = localStorage.getItem(chavePessoas);
    if (texto === null) {
        return [];
    }

    try {
        const dados = JSON.parse(texto);
        if (Array.isArray(dados)) {
            return dados;
        }
        throw new Error("Formato inválido");
    } catch (erro) {
        console.error("Não foi possível carregar os dados salvos:", erro);
        return [];
    }
}

/* ==========================================================
   INÍCIO — Funções de regra de negócio
   ========================================================== */

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) {
        return { texto: "Abaixo do peso", classe: "abaixo" };
    }
    if (imc < 25) {
        return { texto: "Peso normal", classe: "normal" };
    }
    if (imc < 30) {
        return { texto: "Sobrepeso", classe: "sobrepeso" };
    }
    if (imc < 35) {
        return { texto: "Obesidade grau I", classe: "obesidade" };
    }
    if (imc < 40) {
        return { texto: "Obesidade grau II", classe: "obesidade" };
    }
    return { texto: "Obesidade grau III", classe: "obesidade" };
}

function formatar(valor, casas) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas,
    });
}

/* ==========================================================
   FIM — Funções de regra de negócio
   ========================================================== */

/* ---------- Montagem da tabela ---------- */

function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

function criarLinha(pessoa) {
    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;

    if (pessoa.id === idEmEdicao) {
        tr.classList.add("em-edicao");
    }

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
    tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));
    tr.appendChild(criarCelula(formatar(imc, 1)));

    // Coluna de classificação com o selo colorido
    const tdClassificacao = document.createElement("td");
    const selo = document.createElement("span");
    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;
    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    // Coluna de ações
    const tdAcoes = document.createElement("td");
    tdAcoes.classList.add("acoes");

    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.classList.add("editar");
    btnEditar.textContent = "Editar";
    btnEditar.setAttribute("aria-label", "Editar " + pessoa.nome);

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.classList.add("remover");
    btnRemover.textContent = "Apagar";
    btnRemover.setAttribute("aria-label", "Apagar " + pessoa.nome);

    tdAcoes.appendChild(btnEditar);
    tdAcoes.appendChild(btnRemover);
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

    pessoas.forEach((pessoa) => {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}

/* ---------- Formulário ---------- */

function lerFormulario() {
    return {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value),
    };
}

function validarDados(dados) {
    if (dados.nome.length < 2) {
        return "Informe o nome com no mínimo duas letras.";
    }
    if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
        return "A idade deve ser um número inteiro entre 1 e 120.";
    }
    if (!Number.isFinite(dados.altura) || dados.altura < 0.5 || dados.altura > 2.5) {
        return "A altura deve estar entre 0,5 m e 2,5 m.";
    }
    if (!Number.isFinite(dados.peso) || dados.peso < 2 || dados.peso > 500) {
        return "O peso deve estar entre 2 kg e 500 kg.";
    }
    return "";
}

function mostrarErro(mensagem) {
    mensagemDeErro.textContent = mensagem;
    mensagemDeErro.hidden = false;
}

function limparErro() {
    mensagemDeErro.textContent = "";
    mensagemDeErro.hidden = true;
}

/* ---------- Operações sobre a lista ---------- */

function adicionarPessoa(dados) {
    pessoas.push({
        id: gerarCodigo(),
        nome: dados.nome,
        idade: dados.idade,
        altura: dados.altura,
        peso: dados.peso,
    });
}

function atualizarPessoa(id, dados) {
    const pessoa = pessoas.find((p) => p.id === id);
    if (!pessoa) {
        return;
    }
    pessoa.nome = dados.nome;
    pessoa.idade = dados.idade;
    pessoa.altura = dados.altura;
    pessoa.peso = dados.peso;
}

function removerPessoa(id) {
    pessoas = pessoas.filter((p) => p.id !== id);
    if (id === idEmEdicao) {
        cancelarEdicao();
    }
    salvar();
    render();
}

/* ---------- Modo de edição ---------- */

function iniciarEdicao(id) {
    const pessoa = pessoas.find((p) => p.id === id);
    if (!pessoa) {
        return;
    }

    idEmEdicao = id;
    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = "Editando pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    limparErro();
    render();
    inputNome.focus();
}

function cancelarEdicao() {
    idEmEdicao = null;
    formPessoa.reset();

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    limparErro();
    render();
}

/* ---------- Eventos ---------- */

formPessoa.addEventListener("submit", (e) => {
    e.preventDefault();

    const dados = lerFormulario();
    const erro = validarDados(dados);

    if (erro !== "") {
        mostrarErro(erro);
        return;
    }

    limparErro();

    if (idEmEdicao !== null) {
        atualizarPessoa(idEmEdicao, dados);
        idEmEdicao = null;
        tituloForm.textContent = "Nova pessoa";
        btnSalvar.textContent = "Salvar";
        btnCancelar.hidden = true;
    } else {
        adicionarPessoa(dados);
    }

    salvar();
    formPessoa.reset();
    inputNome.focus();
    render();
});

btnCancelar.addEventListener("click", cancelarEdicao);

// Delegação de eventos: um único listener para todos os botões da tabela
tabelaPessoas.addEventListener("click", (e) => {
    const botao = e.target.closest("button");
    if (!botao) {
        return;
    }

    const linha = botao.closest("tr");
    const id = Number(linha.dataset.id);

    if (botao.classList.contains("editar")) {
        iniciarEdicao(id);
    } else if (botao.classList.contains("remover")) {
        const pessoa = pessoas.find((p) => p.id === id);
        const nome = pessoa ? pessoa.nome : "esta pessoa";
        if (confirm("Deseja apagar o registro de " + nome + "?")) {
            removerPessoa(id);
        }
    }
});

/* ---------- Inicialização ---------- */

pessoas = carregarPessoas();
ajustarContadorCodigo();
render();
