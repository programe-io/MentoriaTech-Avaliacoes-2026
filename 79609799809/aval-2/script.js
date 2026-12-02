/* =========================================
   Blog Pessoal sobre Jogos - Kennedy Aragão
   Arquivo: script.js
   ========================================= */

const AUTOR_BLOG = "Kennedy Aragão";

const posts = [
    {
        id: 1,
        titulo: "Vale a pena jogar RPGs de mundo aberto hoje em dia?",
        categoria: "Análise",
        data: "02 de Dezembro de 2026",
        resumo: "Com mapas cada vez maiores e centenas de missões secundárias, será que os jogos de mundo aberto ainda conseguem prender nossa atenção sem se tornarem repetitivos? Confira minha opinião completa.",
        conteudo: "Os RPGs de mundo aberto evoluíram muito em escala gráfica e liberdade, mas o excesso de marcadores no mapa pode cansar quem tem pouco tempo para jogar. Na minha experiência, os melhores títulos atuais são aqueles que valorizam a exploração orgânica e missões com impacto real na história, em vez de apenas encher linguiça."
    },
    {
        id: 2,
        titulo: "Top 5 jogos indies que me surpreenderam este ano",
        categoria: "Dicas & Guias",
        data: "25 de Novembro de 2026",
        resumo: "Nem só de grandes produções vive a indústria. Separei cinco jogos independentes com mecânicas criativas e histórias emocionantes que todo jogador deveria experimentar.",
        conteudo: "Jogos independentes costumam ousar onde os grandes estúdios jogam no seguro. Entre roguelikes precisos, metroidvanias atmosféricos e aventuras narrativas curtas e intensas, o cenário indie continua sendo um dos lugares mais criativos para quem ama videogames."
    },
    {
        id: 3,
        titulo: "Como montar um setup gamer equilibrado sem gastar uma fortuna",
        categoria: "Notícias",
        data: "18 de Novembro de 2026",
        resumo: "Dicas práticas para escolher processador, placa de vídeo, monitor e periféricos focando em desempenho real nos jogos que você mais curte.",
        conteudo: "Nem sempre o componente mais caro entrega a melhor experiência para o seu perfil. Defina primeiro a resolução e a taxa de quadros que você busca, priorize uma boa fonte e ventilação no gabinete e evite gastos desnecessários com estética antes do desempenho."
    }
];

const postsContainer = document.getElementById("posts-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const modal = document.getElementById("post-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal");

let categoriaAtual = "Todos";

function renderizarPosts() {
    if (!postsContainer) return;

    const termoBusca = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtrados = posts.filter((post) => {
        const bateCategoria = categoriaAtual === "Todos" || post.categoria === categoriaAtual;
        const bateBusca =
            post.titulo.toLowerCase().includes(termoBusca) ||
            post.resumo.toLowerCase().includes(termoBusca) ||
            post.categoria.toLowerCase().includes(termoBusca);
        return bateCategoria && bateBusca;
    });

    if (filtrados.length === 0) {
        postsContainer.innerHTML = `
            <article class="post">
                <h3>Nenhuma postagem encontrada</h3>
                <p>Tente outro termo de busca ou selecione outra categoria no blog de <strong>${AUTOR_BLOG}</strong>.</p>
            </article>
        `;
        return;
    }

    postsContainer.innerHTML = filtrados
        .map(
            (post) => `
        <article class="post">
            <span class="post-tag">${post.categoria}</span>
            <h3>${post.titulo}</h3>
            <div class="post-meta">Por <strong>${AUTOR_BLOG}</strong> • ${post.data}</div>
            <p>${post.resumo}</p>
            <button type="button" class="btn btn-ler" data-id="${post.id}">Ler post completo</button>
        </article>
    `
        )
        .join("");
}

function abrirPost(id) {
    const post = posts.find((item) => item.id === Number(id));
    if (!post || !modal || !modalBody) return;

    modalBody.innerHTML = `
        <span class="post-tag">${post.categoria}</span>
        <h3 style="margin: 15px 0 10px; font-size: 1.7rem;">${post.titulo}</h3>
        <div class="post-meta">Por <strong>${AUTOR_BLOG}</strong> • ${post.data}</div>
        <p style="color: var(--text-body); margin-top: 15px;">${post.conteudo}</p>
    `;
    modal.classList.add("ativo");
}

function fecharPost() {
    if (modal) {
        modal.classList.remove("ativo");
    }
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        categoriaAtual = btn.dataset.categoria;
        renderizarPosts();
    });
});

if (searchInput) {
    searchInput.addEventListener("input", renderizarPosts);
}

if (postsContainer) {
    postsContainer.addEventListener("click", (event) => {
        const botao = event.target.closest(".btn-ler");
        if (botao) {
            abrirPost(botao.dataset.id);
        }
    });
}

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", fecharPost);
}

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            fecharPost();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        fecharPost();
    }
});

// Inicializa o blog
renderizarPosts();
