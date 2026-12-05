"use strict";

const CHAVE_STORAGE = "pessoas";

const LIMITES = {
    nome: { max: 50 },
    idade: { min: 1, max: 120 },
    altura: { min: 0.5, max: 2.5 },
    peso: { min: 2, max: 500 },
};

const els = {
    form: document.getElementById("form-pessoa"),
    nome: document.getElementById("input-nome"),
    idade: document.getElementById("input-idade"),
    altura: document.getElementById("input-altura"),
    peso: document.getElementById("input-peso"),
    btnSalvar: document.getElementById("btn-salvar"),
    btnCancelar: document.getElementById("btn-cancelar"),
    titulo: document.getElementById("titulo-form"),
    erro: document.getElementById("erro"),
    tabela: document.getElementById("tabela-pessoas"),
};

let pessoas = carregar();
let idEmEdicao = null;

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

function paraNumero(valor) {
    return Number(String(valor).trim().replace(",", "."));
}

function validar({ nome, idade, altura, peso }) {
    nome = nome.trim();
    if (!nome) return { erro: "Informe o nome.", campo: els.nome };
    if (nome.length > LIMITES.nome.max) {
        return { erro: `O nome deve ter até ${LIMITES.nome.max} caracteres.`, campo: els.nome };
    }

    const n = {
        idade: paraNumero(idade),
        altura: paraNumero(altura),
        peso: paraNumero(peso),
    };

    if (!Number.isInteger(n.idade) || n.idade < LIMITES.idade.min || n.idade > LIMITES.idade.max) {
        return {
            erro: `A idade deve ser um número inteiro entre ${LIMITES.idade.min} e ${LIMITES.idade.max}.`,
            campo: els.idade,
        };
    }
    if (!(n.altura >= LIMITES.altura.min && n.altura <= LIMITES.altura.max)) {
        return {
            erro: `A altura deve estar entre ${LIMITES.altura.min} e ${LIMITES.altura.max} metros.`,
            campo: els.altura,
        };
    }
    if (!(n.peso >= LIMITES.peso.min && n.peso <= LIMITES.peso.max)) {
        return {
            erro: `O peso deve estar entre ${LIMITES.peso.min} e ${LIMITES.peso.max} kg.`,
            campo: els.peso,
        };
    }

    return { dados: { nome, ...n } };
}

function carregar() {
    try {
        const lista = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
        if (!Array.isArray(lista)) return [];
        return lista
            .map((p) => ({
                id: String(p.id ?? p.codigo ?? gerarId()),
                nome: String(p.nome ?? ""),
                idade: Number(p.idade),
                altura: Number(p.altura),
                peso: Number(p.peso),
            }))
            .filter((p) => p.nome && p.altura > 0 && p.peso > 0);
    } catch {
        return [];
    }
}

function salvar() {
    try {
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pessoas));
    } catch {
        mostrarErro("Não foi possível salvar no navegador. Os dados serão perdidos ao fechar a página.");
    }
}

function gerarId() {
    return crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function mostrarErro(mensagem, campo) {
    els.erro.textContent = mensagem;
    els.erro.hidden = false;
    [els.nome, els.idade, els.altura, els.peso].forEach((el) => el.removeAttribute("aria-invalid"));
    if (campo) {
        campo.setAttribute("aria-invalid", "true");
        campo.focus();
    }
}

function limparErro() {
    els.erro.hidden = true;
    els.erro.textContent = "";
    [els.nome, els.idade, els.altura, els.peso].forEach((el) => el.removeAttribute("aria-invalid"));
}

function criarCelula(texto, classe) {
    const td = document.createElement("td");
    td.textContent = texto;
    if (classe) td.className = classe;
    return td;
}

function criarCelulaSelo(texto, classe) {
    const td = document.createElement("td");
    const selo = document.createElement("span");
    selo.className = `selo ${classe}`;
    selo.textContent = texto;
    td.append(selo);
    return td;
}

function criarBotao(texto, acao, id, extra = "") {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = texto;
    b.className = extra;
    b.dataset.acao = acao;
    b.dataset.id = id;
    return b;
}

function renderizar() {
    els.tabela.replaceChildren();

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = criarCelula("Nenhuma pessoa cadastrada. Preencha o formulário para começar.", "vazio");
        td.colSpan = 7;
        tr.append(td);
        els.tabela.append(tr);
        return;
    }

    const fragmento = document.createDocumentFragment();

    for (const p of pessoas) {
        const imc = calcularImc(p.peso, p.altura);
        const { texto, classe } = classificarImc(imc);

        const tr = document.createElement("tr");
        if (p.id === idEmEdicao) tr.classList.add("em-edicao");

        const tdAcoes = document.createElement("td");
        const grupo = document.createElement("div");
        grupo.className = "acoes";
        const btnEditar = criarBotao("Editar", "editar", p.id);
        const btnExcluir = criarBotao("Excluir", "excluir", p.id, "remover");
        btnEditar.setAttribute("aria-label", `Editar ${p.nome}`);
        btnExcluir.setAttribute("aria-label", `Excluir ${p.nome}`);
        grupo.append(btnEditar, btnExcluir);
        tdAcoes.append(grupo);

        tr.append(
            criarCelula(p.nome),
            criarCelula(String(p.idade)),
            criarCelula(`${p.altura.toFixed(2).replace(".", ",")} m`),
            criarCelula(`${p.peso.toFixed(1).replace(".", ",")} kg`),
            criarCelula(imc.toFixed(1).replace(".", ",")),
            criarCelulaSelo(texto, classe),
            tdAcoes
        );
        fragmento.append(tr);
    }

    els.tabela.append(fragmento);
}

function entrarEmEdicao(pessoa) {
    idEmEdicao = pessoa.id;
    els.nome.value = pessoa.nome;
    els.idade.value = pessoa.idade;
    els.altura.value = pessoa.altura;
    els.peso.value = pessoa.peso;
    els.titulo.textContent = "Editar pessoa";
    els.btnSalvar.textContent = "Atualizar";
    els.btnCancelar.hidden = false;
    limparErro();
    renderizar();
    els.nome.focus();
}

function sairDaEdicao() {
    idEmEdicao = null;
    els.form.reset();
    els.titulo.textContent = "Nova pessoa";
    els.btnSalvar.textContent = "Salvar";
    els.btnCancelar.hidden = true;
    limparErro();
    renderizar();
}

els.form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const resultado = validar({
        nome: els.nome.value,
        idade: els.idade.value,
        altura: els.altura.value,
        peso: els.peso.value,
    });

    if (resultado.erro) {
        mostrarErro(resultado.erro, resultado.campo);
        return;
    }

    if (idEmEdicao) {
        pessoas = pessoas.map((p) => (p.id === idEmEdicao ? { ...p, ...resultado.dados } : p));
    } else {
        pessoas.push({ id: gerarId(), ...resultado.dados });
    }

    salvar();
    sairDaEdicao();
    els.nome.focus();
});

els.btnCancelar.addEventListener("click", sairDaEdicao);

els.tabela.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;

    const pessoa = pessoas.find((p) => p.id === botao.dataset.id);
    if (!pessoa) return;

    if (botao.dataset.acao === "editar") {
        entrarEmEdicao(pessoa);
    } else if (botao.dataset.acao === "excluir") {
        if (!confirm(`Excluir ${pessoa.nome}?`)) return;
        pessoas = pessoas.filter((p) => p.id !== pessoa.id);
        salvar();
        if (idEmEdicao === pessoa.id) sairDaEdicao();
        else renderizar();
    }
});

renderizar();
