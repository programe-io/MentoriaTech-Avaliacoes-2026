
const STORAGE_KEY = "fichas_anamnese_v1";

let fichas = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let fichaAtualId = null;

const form = document.getElementById("anamneseForm");
const lista = document.getElementById("listaFichas");
const buscarInput = document.getElementById("buscarInput");

function salvarNoNavegador() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fichas));
}

function obterDadosFormulario() {
    return Object.fromEntries(new FormData(form).entries());
}

function preencherFormulario(dados) {
    Object.entries(dados).forEach(([campo, valor]) => {
        const elemento = form.elements.namedItem(campo);
        if (elemento) elemento.value = valor ?? "";
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = obterDadosFormulario();

    if (!dados.nome.trim() || !dados.queixa.trim()) {
        alert("Preencha o nome do paciente e a queixa principal.");
        return;
    }

    if (fichaAtualId) {
        fichas = fichas.map(ficha =>
            ficha.id === fichaAtualId
                ? { ...ficha, dados, atualizadoEm: new Date().toISOString() }
                : ficha
        );
    } else {
        fichas.unshift({
            id: Date.now(),
            dados,
            criadoEm: new Date().toISOString()
        });
    }

    salvarNoNavegador();

    form.reset();
    fichaAtualId = null;

    document.querySelector(".btn-principal").textContent = "Salvar ficha";

    renderizarFichas();

    alert("Ficha salva com sucesso!");
});

function editarFicha(id) {
    const ficha = fichas.find(item => item.id === id);

    if (!ficha) return;

    fichaAtualId = id;
    preencherFormulario(ficha.dados);

    document.querySelector(".btn-principal").textContent = "Atualizar ficha";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function excluirFicha(id) {
    if (!confirm("Deseja excluir esta ficha?")) return;

    fichas = fichas.filter(ficha => ficha.id !== id);

    salvarNoNavegador();
    renderizarFichas();
}

function renderizarFichas() {
    const termo = (buscarInput.value || "").trim().toLowerCase();

    const encontradas = fichas.filter(ficha =>
        (ficha.dados.nome || "").toLowerCase().includes(termo)
    );

    lista.innerHTML = "";

    if (encontradas.length === 0) {
        lista.innerHTML = '<p class="vazio">Nenhuma ficha encontrada.</p>';
        return;
    }

    encontradas.forEach(ficha => {
        const linha = document.createElement("div");
        linha.className = "registro";

        const info = document.createElement("div");

        const nome = document.createElement("strong");
        nome.textContent = ficha.dados.nome || "Paciente sem nome";

        const detalhe = document.createElement("small");
        detalhe.textContent =
            "Atendimento: " +
            (ficha.dados.dataAtendimento || "Data não informada");

        info.append(nome, detalhe);

        const acoes = document.createElement("div");
        acoes.className = "registro-acoes";

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.type = "button";
        editar.addEventListener("click", () => editarFicha(ficha.id));

        const imprimir = document.createElement("button");
        imprimir.textContent = "Imprimir";
        imprimir.type = "button";
        imprimir.addEventListener("click", () => {
            editarFicha(ficha.id);
            setTimeout(() => window.print(), 200);
        });

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.type = "button";
        excluir.className = "excluir";
        excluir.addEventListener("click", () => excluirFicha(ficha.id));

        acoes.append(editar, imprimir, excluir);
        linha.append(info, acoes);

        lista.appendChild(linha);
    });
}

document.getElementById("limparBtn").addEventListener("click", () => {
    if (!confirm("Limpar os campos do formulário?")) return;

    form.reset();
    fichaAtualId = null;

    document.querySelector(".btn-principal").textContent = "Salvar ficha";
});

document.getElementById("imprimirBtn").addEventListener("click", () => {
    window.print();
});

buscarInput.addEventListener("input", renderizarFichas);

renderizarFichas();
