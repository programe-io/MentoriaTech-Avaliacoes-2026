/* ==========================================
   NOTESPACE - GERENCIADOR DE NOTAS
   ========================================== */

// CARREGAR NOTAS DO NAVEGADOR
let notas = [];

try {
    notas = JSON.parse(localStorage.getItem("notespace_notas")) || [];
} catch (erro) {
    notas = [];
}

let notaEditando = null;
let filtroAtual = "todas";
let visualizacaoAtual = "normal";

// ELEMENTOS HTML
const botaoNovaNota = document.getElementById("botaoNovaNota");
const modalNota = document.getElementById("modalNota");
const fecharModal = document.getElementById("fecharModal");

const formNota = document.getElementById("formNota");
const tituloNota = document.getElementById("tituloNota");
const conteudoNota = document.getElementById("conteudoNota");

const tituloModal = document.getElementById("tituloModal");
const botaoSalvarNota = document.getElementById("botaoSalvarNota");
const botaoCancelar = document.getElementById("botaoCancelar");

const listaNotas = document.getElementById("listaNotas");
const pesquisaNotas = document.getElementById("pesquisaNotas");
const contadorNotas = document.getElementById("contadorNotas");
const mensagemVazia = document.getElementById("mensagemVazia");

const filtros = document.querySelectorAll(".filtro");
const menuItens = document.querySelectorAll(".menu-item");

// ==========================================
// SALVAR NOTAS
// ==========================================

function salvarNotas() {
    localStorage.setItem("notespace_notas", JSON.stringify(notas));
}

// ==========================================
// ESCAPAR HTML
// ==========================================

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entidades[caractere];
    });
}

// ==========================================
// FORMATAR DATA
// ==========================================

function formatarData(data) {
    return new Date(data).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

// ==========================================
// ABRIR MODAL
// ==========================================

function abrirModal() {
    modalNota.hidden = false;
    tituloNota.focus();
}

// ==========================================
// FECHAR MODAL
// ==========================================

function fecharJanela() {
    modalNota.hidden = true;
    formNota.reset();
    notaEditando = null;

    tituloModal.textContent = "Nova nota";
    botaoSalvarNota.textContent = "Salvar nota";
}

// ==========================================
// NOVA NOTA
// ==========================================

botaoNovaNota.addEventListener("click", function() {
    notaEditando = null;

    formNota.reset();

    tituloModal.textContent = "Nova nota";
    botaoSalvarNota.textContent = "Salvar nota";

    abrirModal();
});

// ==========================================
// FECHAR MODAL
// ==========================================

fecharModal.addEventListener("click", fecharJanela);

botaoCancelar.addEventListener("click", fecharJanela);

// Fechar clicando fora do modal
modalNota.addEventListener("click", function(event) {
    if (event.target === modalNota) {
        fecharJanela();
    }
});

// Fechar com tecla ESC
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && !modalNota.hidden) {
        fecharJanela();
    }
});

// ==========================================
// CADASTRAR E EDITAR NOTAS
// ==========================================

formNota.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = tituloNota.value.trim();
    const conteudo = conteudoNota.value.trim();

    if (!titulo || !conteudo) {
        alert("Preencha o título e o conteúdo da nota.");
        return;
    }

    // EDITAR NOTA
    if (notaEditando !== null) {
        const nota = notas.find(item => item.id === notaEditando);

        if (!nota) {
            alert("Nota não encontrada.");
            fecharJanela();
            return;
        }

        nota.titulo = titulo;
        nota.conteudo = conteudo;
        nota.atualizadaEm = new Date().toISOString();

        alert("Nota atualizada com sucesso!");

    } else {
        // CRIAR NOVA NOTA
        const novaNota = {
            id: Date.now().toString(),
            titulo: titulo,
            conteudo: conteudo,
            criadaEm: new Date().toISOString(),
            atualizadaEm: new Date().toISOString(),
            favorita: false,
            excluida: false
        };

        notas.unshift(novaNota);

        alert("Nota criada com sucesso!");
    }

    salvarNotas();
    renderizarNotas();
    fecharJanela();
});

// ==========================================
// RENDERIZAR NOTAS
// ==========================================

function renderizarNotas() {
    listaNotas.innerHTML = "";

    const termo = pesquisaNotas.value.toLowerCase().trim();

    let notasFiltradas = notas.filter(nota => {
        // FILTRO DA LIXEIRA
        if (visualizacaoAtual === "lixeira") {
            return nota.excluida === true;
        }

        // ESCONDER NOTAS EXCLUÍDAS
        if (nota.excluida) {
            return false;
        }

        // FILTRO FAVORITAS
        if (filtroAtual === "favoritas") {
            if (!nota.favorita) return false;
        }

        // FILTRO RECENTES (ÚLTIMOS 7 DIAS)
        if (filtroAtual === "recentes") {
            const dataNota = new Date(nota.atualizadaEm || nota.criadaEm);
            const agora = new Date();
            const diferenca = agora - dataNota;

            const seteDias = 7 * 24 * 60 * 60 * 1000;

            if (diferenca > seteDias || diferenca < 0) {
                return false;
            }
        }

        // PESQUISA
        const correspondePesquisa =
            nota.titulo.toLowerCase().includes(termo) ||
            nota.conteudo.toLowerCase().includes(termo);

        return correspondePesquisa;
    });

    // CONTADOR
    contadorNotas.textContent =
        `${notasFiltradas.length} ${
            notasFiltradas.length === 1 ? "nota" : "notas"
        }`;

    // MENSAGEM VAZIA
    mensagemVazia.style.display =
        notasFiltradas.length === 0 ? "block" : "none";

    if (visualizacaoAtual === "lixeira") {
        mensagemVazia.querySelector("h3").textContent =
            "Lixeira vazia";

        mensagemVazia.querySelector("p").textContent =
            "Notas excluídas aparecerão aqui.";
    } else {
        mensagemVazia.querySelector("h3").textContent =
            "Nenhuma nota encontrada";

        mensagemVazia.querySelector("p").textContent =
            "Crie sua primeira nota para começar a organizar suas ideias.";
    }

    // CRIAR CARDS
    notasFiltradas.forEach(nota => {
        const card = document.createElement("article");
        card.className = "nota";

        const titulo = escaparHTML(nota.titulo);
        const conteudo = escaparHTML(nota.conteudo);

        const data = formatarData(
            nota.atualizadaEm || nota.criadaEm
        );

        if (visualizacaoAtual === "lixeira") {
            card.innerHTML = `
                <h3>${titulo}</h3>

                <p>${conteudo}</p>

                <div class="notaData">
                    Excluída • ${data}
                </div>

                <div class="notaAcoes">
                    <button data-acao="restaurar" data-id="${nota.id}">
                        ♻️ Restaurar
                    </button>

                    <button class="excluirNota"
                        data-acao="excluir-permanente"
                        data-id="${nota.id}">
                        Excluir definitivamente
                    </button>
                </div>
            `;
        } else {
            card.innerHTML = `
                <h3>${titulo}</h3>

                <p>${conteudo}</p>

                <div class="notaData">
                    ${data}
                </div>

                <div class="notaAcoes">
                    <button
                        class="favoritar"
                        data-acao="favoritar"
                        data-id="${nota.id}">
                        ${nota.favorita ? "⭐ Favorita" : "☆ Favoritar"}
                    </button>

                    <button
                        data-acao="editar"
                        data-id="${nota.id}">
                        ✏️ Editar
                    </button>

                    <button
                        class="excluirNota"
                        data-acao="excluir"
                        data-id="${nota.id}">
                        🗑️ Excluir
                    </button>
                </div>
            `;
        }

        listaNotas.appendChild(card);
    });
}

// ==========================================
// AÇÕES DOS CARDS
// ==========================================

listaNotas.addEventListener("click", function(event) {
    const botao = event.target.closest("button");

    if (!botao) return;

    const acao = botao.dataset.acao;
    const id = botao.dataset.id;

    const nota = notas.find(item => item.id === id);

    if (!nota) return;

    // EDITAR
    if (acao === "editar") {
        notaEditando = id;

        tituloNota.value = nota.titulo;
        conteudoNota.value = nota.conteudo;

        tituloModal.textContent = "Editar nota";
        botaoSalvarNota.textContent = "Salvar alterações";

        abrirModal();
    }

    // FAVORITAR
    if (acao === "favoritar") {
        nota.favorita = !nota.favorita;

        salvarNotas();
        renderizarNotas();
    }

    // EXCLUIR PARA LIXEIRA
    if (acao === "excluir") {
        const confirmar = confirm(
            `Deseja enviar "${nota.titulo}" para a lixeira?`
        );

        if (!confirmar) return;

        nota.excluida = true;
        nota.excluidaEm = new Date().toISOString();

        salvarNotas();
        renderizarNotas();
    }

    // RESTAURAR
    if (acao === "restaurar") {
        nota.excluida = false;
        delete nota.excluidaEm;

        salvarNotas();
        renderizarNotas();
    }

    // EXCLUIR DEFINITIVAMENTE
    if (acao === "excluir-permanente") {
        const confirmar = confirm(
            `Excluir "${nota.titulo}" definitivamente? Essa ação não poderá ser desfeita.`
        );

        if (!confirmar) return;

        notas = notas.filter(item => item.id !== id);

        salvarNotas();
        renderizarNotas();
    }
});

// ==========================================
// PESQUISA
// ==========================================

pesquisaNotas.addEventListener("input", renderizarNotas);

// ==========================================
// FILTROS
// ==========================================

filtros.forEach(botao => {
    botao.addEventListener("click", function() {
        filtros.forEach(item => item.classList.remove("ativo"));

        botao.classList.add("ativo");

        filtroAtual = botao.dataset.filtro;
        visualizacaoAtual = "normal";

        atualizarMenu();
        renderizarNotas();
    });
});

// ==========================================
// MENU LATERAL
// ==========================================

menuItens.forEach(item => {
    item.addEventListener("click", function(event) {
        event.preventDefault();

        menuItens.forEach(menu => menu.classList.remove("ativo"));
        item.classList.add("ativo");

        const texto = item.textContent.toLowerCase();

        if (texto.includes("lixeira")) {
            visualizacaoAtual = "lixeira";
            filtroAtual = "todas";
        } else if (texto.includes("favoritas")) {
            visualizacaoAtual = "normal";
            filtroAtual = "favoritas";
        } else {
            visualizacaoAtual = "normal";
            filtroAtual = "todas";
        }

        // Sincronizar botões de filtro
        filtros.forEach(botao => {
            botao.classList.toggle(
                "ativo",
                botao.dataset.filtro === filtroAtual
            );
        });

        renderizarNotas();
    });
});

// ==========================================
// ATUALIZAR MENU
// ==========================================

function atualizarMenu() {
    menuItens.forEach(item => {
        const texto = item.textContent.toLowerCase();

        item.classList.remove("ativo");

        if (
            filtroAtual === "todas" &&
            texto.includes("todas as notas")
        ) {
            item.classList.add("ativo");
        }

        if (
            filtroAtual === "favoritas" &&
            texto.includes("favoritas")
        ) {
            item.classList.add("ativo");
        }
    });
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================

renderizarNotas();