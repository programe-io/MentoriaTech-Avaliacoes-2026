/* =========================================
   Blog Universo Feminino - Miqueias Marcos
   Arquivo: script.js
   ========================================= */

const AUTOR_BLOG = "Miqueias Marcos";

const artigos = [
    {
        id: 1,
        titulo: "Mulheres que transformaram a ciência e a tecnologia no Brasil",
        categoria: "Histórias",
        data: "02 de Dezembro de 2026",
        destaque: "Ciência, Inovação & Protagonismo",
        resumo: "Conheça a trajetória de pesquisadoras, engenheiras e lideranças femininas que abriram caminhos e continuam inspirando novas gerações.",
        conteudo: "Ao longo das últimas décadas, pesquisadoras brasileiras lideraram descobertas fundamentais na saúde, na engenharia e na computação. Dar visibilidade a essas histórias ajuda a incentivar mais jovens a ocuparem espaços estratégicos na ciência e na tecnologia."
    },
    {
        id: 2,
        titulo: "O crescimento do empreendedorismo feminino e novos negócios",
        categoria: "Carreira",
        data: "26 de Novembro de 2026",
        destaque: "Liderança, Autonomia & Negócios",
        resumo: "Como cada vez mais mulheres estão liderando projetos inovadores, construindo redes de apoio e conquistando independência financeira.",
        conteudo: "O empreendedorismo feminino vem ganhando força em setores como tecnologia, comércio digital, educação e serviços criativos. Redes de mentoria, capacitação e acesso a crédito têm sido pilares importantes para consolidar negócios liderados por mulheres."
    },
    {
        id: 3,
        titulo: "Escritoras contemporâneas que vale a pena colocar na sua lista",
        categoria: "Cultura",
        data: "19 de Novembro de 2026",
        destaque: "Literatura, Arte & Expressão",
        resumo: "Uma seleção de autoras nacionais e internacionais com obras marcantes sobre memória, identidade e relações humanas.",
        conteudo: "A literatura escrita por mulheres vive um momento de grande diversidade de vozes e estilos. De romances intimistas a crônicas sociais, essas autoras oferecem leituras envolventes e cheias de sensibilidade."
    }
];

const postsContainer = document.getElementById("posts-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const modal = document.getElementById("post-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal");

let categoriaAtual = "Todos";

function renderizarArtigos() {
    if (!postsContainer) return;

    const termoBusca = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtrados = artigos.filter((item) => {
        const bateCategoria = categoriaAtual === "Todos" || item.categoria === categoriaAtual;
        const bateBusca =
            item.titulo.toLowerCase().includes(termoBusca) ||
            item.resumo.toLowerCase().includes(termoBusca) ||
            item.categoria.toLowerCase().includes(termoBusca) ||
            item.destaque.toLowerCase().includes(termoBusca);
        return bateCategoria && bateBusca;
    });

    if (filtrados.length === 0) {
        postsContainer.innerHTML = `
            <article class="post">
                <h3>Nenhum artigo encontrado</h3>
                <p>Nenhum texto encontrado no blog de <strong>${AUTOR_BLOG}</strong> com esse filtro. Tente outra busca.</p>
            </article>
        `;
        return;
    }

    postsContainer.innerHTML = filtrados
        .map(
            (item) => `
        <article class="post">
            <span class="post-tag">${item.categoria}</span>
            <h3>${item.titulo}</h3>
            <div class="post-meta">Por <strong>${AUTOR_BLOG}</strong> • ${item.data}</div>
            <div class="destaque-tema">✨ ${item.destaque}</div>
            <p>${item.resumo}</p>
            <button type="button" class="btn btn-ler" data-id="${item.id}">Ler artigo completo</button>
        </article>
    `
        )
        .join("");
}

function abrirArtigo(id) {
    const item = artigos.find((artigo) => artigo.id === Number(id));
    if (!item || !modal || !modalBody) return;

    modalBody.innerHTML = `
        <span class="post-tag">${item.categoria}</span>
        <h3 style="margin: 15px 0 10px; font-size: 1.7rem; color: var(--bg-header);">${item.titulo}</h3>
        <div class="post-meta">Por <strong>${AUTOR_BLOG}</strong> • ${item.data}</div>
        <div class="destaque-tema">✨ ${item.destaque}</div>
        <p style="color: var(--text-body); margin-top: 15px;">${item.conteudo}</p>
    `;
    modal.classList.add("ativo");
}

function fecharArtigo() {
    if (modal) {
        modal.classList.remove("ativo");
    }
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        categoriaAtual = btn.dataset.categoria;
        renderizarArtigos();
    });
});

if (searchInput) {
    searchInput.addEventListener("input", renderizarArtigos);
}

if (postsContainer) {
    postsContainer.addEventListener("click", (event) => {
        const botao = event.target.closest(".btn-ler");
        if (botao) {
            abrirArtigo(botao.dataset.id);
        }
    });
}

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", fecharArtigo);
}

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            fecharArtigo();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        fecharArtigo();
    }
});

// Inicializa o blog
renderizarArtigos();
