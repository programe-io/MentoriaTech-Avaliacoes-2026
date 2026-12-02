/* =========================================
   Blog Pessoal sobre Livros - Kennedy Aragão
   Arquivo: script.js
   ========================================= */

const AUTOR_BLOG = "Kennedy Aragão";

const resenhas = [
    {
        id: 1,
        titulo: "1984 — George Orwell",
        categoria: "Ficção & Distopia",
        nota: 5,
        data: "02 de Dezembro de 2026",
        resumo: "Um clássico atemporal sobre vigilância, manipulação da linguagem e resistência individual. Minha leitura e reflexões sobre por que essa obra continua tão atual.",
        conteudo: "Reler 1984 é perceber como a construção da Novilíngua e o controle da memória coletiva funcionam de maneira assustadora. O ritmo da narrativa prende do início ao fim, e o desfecho deixa uma reflexão profunda sobre liberdade de pensamento e senso crítico."
    },
    {
        id: 2,
        titulo: "O Nome do Vento — Patrick Rothfuss",
        categoria: "Fantasia",
        nota: 5,
        data: "24 de Novembro de 2026",
        resumo: "A jornada de Kvothe contada por ele mesmo: música, magia e uma escrita poética que transforma cada capítulo em uma experiência envolvente.",
        conteudo: "O grande destaque deste livro é a prosa elegante e a forma como a magia (Simpatia) tem regras lógicas bem definidas. A Universidade, as amizades e a busca por respostas sobre o Chandriano tornam a leitura difícil de largar."
    },
    {
        id: 3,
        titulo: "Hábitos Atômicos — James Clear",
        categoria: "Não Ficção",
        nota: 4,
        data: "15 de Novembro de 2026",
        resumo: "Pequenas mudanças diárias que geram resultados extraordinários ao longo do tempo. Veja os principais aprendizados que apliquei na minha rotina de leitura.",
        conteudo: "Em vez de focar apenas em metas grandes, o livro ensina a construir sistemas simples: tornar o hábito óbvio, atraente, fácil e satisfatório. Foi essencial para manter a consistência de ler todos os dias, mesmo com a rotina corrida."
    }
];

const postsContainer = document.getElementById("posts-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const modal = document.getElementById("post-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal");

let categoriaAtual = "Todos";

function gerarEstrelas(nota) {
    return "★".repeat(nota) + "☆".repeat(5 - nota);
}

function renderizarResenhas() {
    if (!postsContainer) return;

    const termoBusca = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtradas = resenhas.filter((livro) => {
        const bateCategoria = categoriaAtual === "Todos" || livro.categoria === categoriaAtual;
        const bateBusca =
            livro.titulo.toLowerCase().includes(termoBusca) ||
            livro.resumo.toLowerCase().includes(termoBusca) ||
            livro.categoria.toLowerCase().includes(termoBusca);
        return bateCategoria && bateBusca;
    });

    if (filtradas.length === 0) {
        postsContainer.innerHTML = `
            <article class="post">
                <h3>Nenhuma resenha encontrada</h3>
                <p>Não encontrei livros com esse termo na estante de <strong>${AUTOR_BLOG}</strong>. Tente outra busca ou categoria.</p>
            </article>
        `;
        return;
    }

    postsContainer.innerHTML = filtradas
        .map(
            (livro) => `
        <article class="post">
            <span class="post-tag">${livro.categoria}</span>
            <h3>${livro.titulo}</h3>
            <div class="post-meta">
                Resenha por <strong>${AUTOR_BLOG}</strong> • ${livro.data} • 
                <span aria-label="Nota ${livro.nota} de 5">${gerarEstrelas(livro.nota)}</span>
            </div>
            <p>${livro.resumo}</p>
            <button type="button" class="btn btn-ler" data-id="${livro.id}">Ler resenha completa</button>
        </article>
    `
        )
        .join("");
}

function abrirResenha(id) {
    const livro = resenhas.find((item) => item.id === Number(id));
    if (!livro || !modal || !modalBody) return;

    modalBody.innerHTML = `
        <span class="post-tag">${livro.categoria}</span>
        <h3 style="margin: 15px 0 10px; font-size: 1.7rem;">${livro.titulo}</h3>
        <div class="post-meta">
            Resenha por <strong>${AUTOR_BLOG}</strong> • ${livro.data} • ${gerarEstrelas(livro.nota)}
        </div>
        <p style="color: var(--text-body); margin-top: 15px;">${livro.conteudo}</p>
    `;
    modal.classList.add("ativo");
}

function fecharResenha() {
    if (modal) {
        modal.classList.remove("ativo");
    }
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        categoriaAtual = btn.dataset.categoria;
        renderizarResenhas();
    });
});

if (searchInput) {
    searchInput.addEventListener("input", renderizarResenhas);
}

if (postsContainer) {
    postsContainer.addEventListener("click", (event) => {
        const botao = event.target.closest(".btn-ler");
        if (botao) {
            abrirResenha(botao.dataset.id);
        }
    });
}

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", fecharResenha);
}

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            fecharResenha();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        fecharResenha();
    }
});

// Inicializa o blog literário
renderizarResenhas();
