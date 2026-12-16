
const STORAGE_KEY = "ficha_anamnese_registros_v2";

const form = document.getElementById("anamneseForm");
const records = document.getElementById("records");
const searchInput = document.getElementById("searchInput");
const saveBtn = document.getElementById("saveBtn");

let fichas = carregarFichas();
let fichaEmEdicao = null;

function carregarFichas() {
    try {
        const dados = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

function persistir() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fichas));
        return true;
    } catch {
        alert("Erro ao salvar as fichas.");
        return false;
    }
}

function dadosDoFormulario() {
    return Object.fromEntries(new FormData(form).entries());
}

function iniciarNovaFicha() {
    form.reset();
    fichaEmEdicao = null;
    saveBtn.textContent = "Salvar ficha";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const dados = dadosDoFormulario();
    dados.nome = (dados.nome || "").trim();
    dados.queixa = (dados.queixa || "").trim();

    if (!dados.nome || !dados.queixa) {
        alert("Preencha o nome e a queixa principal.");
        return;
    }

    if (fichaEmEdicao !== null) {
        fichas = fichas.map(ficha =>
            ficha.id === fichaEmEdicao
                ? { ...ficha, dados }
                : ficha
        );
    } else {
        fichas.unshift({
            id: Date.now().toString(36) + Math.random().toString(36).slice(2),
            dados,
            criadoEm: new Date().toISOString()
        });
    }

    if (!persistir()) return;

    iniciarNovaFicha();
    renderizar();
    alert("Ficha salva com sucesso!");
});

function editarFicha(id) {
    const ficha = fichas.find(item => item.id === id);
    if (!ficha) return;

    fichaEmEdicao = id;

    Object.entries(ficha.dados).forEach(([nome, valor]) => {
        const campo = form.elements.namedItem(nome);
        if (campo) campo.value = valor ?? "";
    });

    saveBtn.textContent = "Atualizar ficha";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function excluirFicha(id) {
    const ficha = fichas.find(item => item.id === id);
    if (!ficha) return;

    if (!confirm(`Excluir a ficha de ${ficha.dados.nome}?`)) return;

    fichas = fichas.filter(item => item.id !== id);

    if (!persistir()) return;

    if (fichaEmEdicao === id) iniciarNovaFicha();

    renderizar();
}

function criarBotao(texto, classe, acao) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.className = classe;
    botao.addEventListener("click", acao);
    return botao;
}

function renderizar() {
    const termo = searchInput.value.trim().toLowerCase();

    const filtradas = fichas.filter(ficha =>
        (ficha.dados.nome || "").toLowerCase().includes(termo)
    );

    records.replaceChildren();

    if (!filtradas.length) {
        const vazio = document.createElement("p");
        vazio.className = "empty";
        vazio.textContent = "Nenhuma ficha encontrada.";
        records.appendChild(vazio);
        return;
    }

    filtradas.forEach(ficha => {
        const linha = document.createElement("article");
        linha.className = "record";

        const info = document.createElement("div");

        const nome = document.createElement("strong");
        nome.textContent = ficha.dados.nome;

        const data = document.createElement("small");
        data.textContent =
            "Atendimento: " +
            (ficha.dados.dataAtendimento || "Não informada");

        info.append(nome, data);

        const acoes = document.createElement("div");
        acoes.className = "record-actions";

        acoes.append(
            criarBotao("Editar", "", () => editarFicha(ficha.id)),
            criarBotao("Imprimir", "", () => imprimirFicha(ficha.id)),
            criarBotao("Excluir", "danger", () => excluirFicha(ficha.id))
        );

        linha.append(info, acoes);
        records.appendChild(linha);
    });
}

function imprimirFicha(id) {
    const ficha = fichas.find(item => item.id === id);
    if (!ficha) return;

    const dadosAnteriores = dadosDoFormulario();
    const idAnterior = fichaEmEdicao;

    form.reset();

    Object.entries(ficha.dados).forEach(([nome, valor]) => {
        const campo = form.elements.namedItem(nome);
        if (campo) campo.value = valor ?? "";
    });

    window.print();

    form.reset();

    if (idAnterior !== null) {
        Object.entries(dadosAnteriores).forEach(([nome, valor]) => {
            const campo = form.elements.namedItem(nome);
            if (campo) campo.value = valor ?? "";
        });

        fichaEmEdicao = idAnterior;
        saveBtn.textContent = "Atualizar ficha";
    } else {
        iniciarNovaFicha();
    }
}

document.getElementById("newBtn").addEventListener("click", iniciarNovaFicha);

document.getElementById("clearBtn").addEventListener("click", () => {
    if (confirm("Limpar os campos preenchidos?")) {
        iniciarNovaFicha();
    }
});

document.getElementById("printBtn").addEventListener("click", () => {
    window.print();
});

searchInput.addEventListener("input", renderizar);

renderizar();
