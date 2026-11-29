const pessoas = [
    {
        nome: "sofia.martins",
        foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200"
    },
    {
        nome: "mariana.prtl",
        foto: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200"
    },
    {
        nome: "lucas.oficial",
        foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200"
    },
    {
        nome: "julia.santos",
        foto: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200"
    },
    {
        nome: "pedro.vibes",
        foto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200"
    },
    {
        nome: "ana.clara",
        foto: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=200"
    },
    {
        nome: "gabriel",
        foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200"
    }
];

let publicacoes = [
    {
        id: 1,
        usuario: "sofia.martins",
        avatar: pessoas[0].foto,
        imagem: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900",
        legenda: "Um dia especial! ✨❤️",
        curtidas: 1248,
        curtido: false,
        comentarios: ["Que linda! ❤️", "Amei essa foto!"]
    },
    {
        id: 2,
        usuario: "mariana.prtl",
        avatar: pessoas[1].foto,
        imagem: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
        legenda: "Colecionando momentos e boas lembranças. 🌅",
        curtidas: 876,
        curtido: false,
        comentarios: ["Perfeito!", "Que paisagem linda!"]
    },
    {
        id: 3,
        usuario: "lucas.oficial",
        avatar: pessoas[2].foto,
        imagem: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
        legenda: "A vida acontece nos pequenos momentos. 🌃",
        curtidas: 2340,
        curtido: false,
        comentarios: ["Muito bom!", "🔥🔥"]
    },
    {
        id: 4,
        usuario: "julia.santos",
        avatar: pessoas[3].foto,
        imagem: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900",
        legenda: "Flores, paz e coisas boas. 🌸",
        curtidas: 1560,
        curtido: false,
        comentarios: ["Maravilhosa!", "🌷❤️"]
    },
    {
        id: 5,
        usuario: "pedro.vibes",
        avatar: pessoas[4].foto,
        imagem: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
        legenda: "Explorando lugares novos! 🌍",
        curtidas: 980,
        curtido: false,
        comentarios: ["Quero conhecer!", "Que lugar incrível!"]
    },
    {
        id: 6,
        usuario: "ana.clara",
        avatar: pessoas[5].foto,
        imagem: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900",
        legenda: "Just me. 💗",
        curtidas: 3210,
        curtido: false,
        comentarios: ["Linda!", "Perfeita!"]
    }
];

let stories = [
    { nome: "Seu story", foto: pessoas[0].foto, imagem: pessoas[0].foto },
    { nome: "mariana.prtl", foto: pessoas[1].foto, imagem: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900" },
    { nome: "lucas.oficial", foto: pessoas[2].foto, imagem: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900" },
    { nome: "julia.santos", foto: pessoas[3].foto, imagem: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900" },
    { nome: "pedro.vibes", foto: pessoas[4].foto, imagem: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900" },
    { nome: "ana.clara", foto: pessoas[5].foto, imagem: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900" },
    { nome: "gabriel", foto: pessoas[6].foto, imagem: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900" }
];

const reels = [
    {
        imagem: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600",
        texto: "Momentos incríveis ✨"
    },
    {
        imagem: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",
        texto: "Uma noite especial 🌙"
    },
    {
        imagem: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
        texto: "Conhecendo o mundo 🌎"
    },
    {
        imagem: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
        texto: "A beleza da natureza 🌅"
    },
    {
        imagem: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
        texto: "Flores e cores 🌸"
    },
    {
        imagem: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
        texto: "Meu estilo 💗"
    }
];

// NAVEGAÇÃO

document.querySelectorAll(".nav-item[data-page]").forEach(item => {
    item.addEventListener("click", () => {
        const pagina = item.dataset.page;

        document.querySelectorAll(".page").forEach(p => {
            p.classList.remove("active");
        });

        document.getElementById(pagina).classList.add("active");

        document.querySelectorAll(".nav-item").forEach(n => {
            n.classList.remove("active");
        });

        item.classList.add("active");

        if (pagina === "profile") atualizarPerfil();
    });
});

// STORIES

function renderStories() {
    const container = document.getElementById("stories");

    container.innerHTML = stories.map((story, index) => `
        <div class="story" onclick="abrirStory(${index})">
            <img src="${story.foto}" alt="${story.nome}">
            <p>${story.nome}</p>
        </div>
    `).join("");
}

function abrirStory(index) {
    const story = stories[index];

    document.getElementById("storyImage").src = story.imagem;
    document.getElementById("storyUser").textContent = story.nome;

    document.getElementById("storyModal").classList.add("show");
}

// PUBLICAÇÕES

function renderPosts() {
    const container = document.getElementById("posts");

    container.innerHTML = publicacoes.map(post => `
        <article class="post">

            <div class="post-header">
                <img class="post-avatar" src="${post.avatar}">
                <div>
                    <span class="post-user">${post.usuario}</span>
                    <span class="post-time"> • 2 h</span>
                </div>
                <button class="post-dots" onclick="alert('Mais opções da publicação')">
                    <i class="fa-solid fa-ellipsis"></i>
                </button>
            </div>

            <img class="post-image"
                src="${post.imagem}"
                onclick="abrirPost(${post.id})"
                alt="Publicação de ${post.usuario}">

            <div class="post-actions">

                <button onclick="curtir(${post.id})">
                    <i class="${post.curtido ? 'fa-solid liked' : 'fa-regular'} fa-heart"></i>
                </button>

                <button onclick="abrirPost(${post.id})">
                    <i class="fa-regular fa-comment"></i>
                </button>

                <button onclick="alert('Compartilhamento demonstrativo')">
                    <i class="fa-regular fa-paper-plane"></i>
                </button>

                <button class="save" onclick="salvar(this)">
                    <i class="fa-regular fa-bookmark"></i>
                </button>

            </div>

            <p class="likes">${post.curtidas.toLocaleString("pt-BR")} curtidas</p>

            <p class="caption">
                <strong>${post.usuario}</strong>${post.legenda}
            </p>

            <button class="comments-link" onclick="abrirPost(${post.id})">
                Ver todos os ${post.comentarios.length} comentários
            </button>

            <form class="comment-form" onsubmit="comentar(event, ${post.id})">
                <input placeholder="Adicione um comentário..." required>
                <button type="submit">Publicar</button>
            </form>

        </article>
    `).join("");
}

// CURTIDAS

function curtir(id) {
    const post = publicacoes.find(p => p.id === id);

    post.curtido = !post.curtido;
    post.curtidas += post.curtido ? 1 : -1;

    renderPosts();
}

// SALVAR PUBLICAÇÃO

function salvar(botao) {
    const icone = botao.querySelector("i");

    icone.classList.toggle("fa-regular");
    icone.classList.toggle("fa-solid");

    botao.style.color =
        icone.classList.contains("fa-solid") ? "#262626" : "";
}

// COMENTÁRIOS

function comentar(event, id) {
    event.preventDefault();

    const post = publicacoes.find(p => p.id === id);
    const input = event.target.querySelector("input");

    post.comentarios.push(input.value);

    renderPosts();
}

// ABRIR PUBLICAÇÃO

function abrirPost(id) {
    const post = publicacoes.find(p => p.id === id);

    document.getElementById("postModalContent").innerHTML = `
        <img src="${post.imagem}" alt="Publicação">

        <div class="modal-details">
            <strong>${post.usuario}</strong>

            <p>${post.legenda}</p>

            <hr>

            <div id="modalComments">
                ${post.comentarios.map(c => `<p>${c}</p>`).join("")}
            </div>

            <hr>

            <p><strong>${post.curtidas}</strong> curtidas</p>

            <form onsubmit="comentarModal(event, ${post.id})">
                <input id="modalCommentInput"
                    placeholder="Adicione um comentário..."
                    required>
                <button type="submit">Publicar</button>
            </form>
        </div>
    `;

    document.getElementById("postModal").classList.add("show");
}

function comentarModal(event, id) {
    event.preventDefault();

    const post = publicacoes.find(p => p.id === id);
    const input = document.getElementById("modalCommentInput");

    post.comentarios.push(input.value);

    abrirPost(id);
}

// SUGESTÕES

function renderSuggestions() {
    const container = document.getElementById("suggestions");

    container.innerHTML = pessoas.slice(1, 6).map(p => `
        <div class="suggestion-item">
            <img src="${p.foto}">
            <div>
                <strong>${p.nome}</strong>
                <small>Sugestão para você</small>
            </div>
            <button onclick="seguir(this)">Seguir</button>
        </div>
    `).join("");
}

function seguir(botao) {
    botao.textContent =
        botao.textContent === "Seguir" ? "Seguindo" : "Seguir";
}

// EXPLORAR

function renderExplore() {
    const imagens = [
        ...publicacoes.map(p => p.imagem),
        ...reels.map(r => r.imagem)
    ];

    document.getElementById("exploreGrid").innerHTML =
        imagens.map((imagem, i) => `
            <img src="${imagem}" onclick="abrirPost(${publicacoes[i % publicacoes.length].id})">
        `).join("");
}

// REELS

function renderReels() {
    document.getElementById("reelsGrid").innerHTML =
        reels.map((reel, index) => `
            <div class="reel-card" onclick="abrirReel(${index})">
                <img src="${reel.imagem}">
                <span><i class="fa-solid fa-play"></i> ${reel.texto}</span>
            </div>
        `).join("");
}

function abrirReel(index) {
    const reel = reels[index];

    document.getElementById("reelModalContent").innerHTML = `
        <img src="${reel.imagem}">
        <h3>${reel.texto}</h3>
        <p>Reel demonstrativo</p>
    `;

    document.getElementById("reelModal").classList.add("show");
}

// PESQUISA

document.getElementById("searchInput").addEventListener("input", event => {
    const termo = event.target.value.toLowerCase();

    const resultados = pessoas.filter(p =>
        p.nome.toLowerCase().includes(termo)
    );

    const postsEncontrados = publicacoes.filter(p =>
        p.usuario.toLowerCase().includes(termo) ||
        p.legenda.toLowerCase().includes(termo)
    );

    document.getElementById("searchResults").innerHTML = `
        ${resultados.map(p => `
            <div class="search-result">
                <img src="${p.foto}">
                <strong>${p.nome}</strong>
            </div>
        `).join("")}

        ${postsEncontrados.map(p => `
            <div class="search-result" onclick="abrirPost(${p.id})">
                <img src="${p.imagem}">
                <strong>${p.usuario} — ${p.legenda}</strong>
            </div>
        `).join("")}
    `;
});

// MENSAGENS

function renderContacts() {
    document.getElementById("contactList").innerHTML =
        pessoas.slice(1).map(p => `
            <div class="contact">
                <img src="${p.foto}">
                <span>${p.nome}</span>
            </div>
        `).join("");
}

// NOTIFICAÇÕES

function renderNotifications() {
    document.getElementById("notificationList").innerHTML =
        pessoas.slice(1, 6).map(p => `
            <div class="notification-item">
                <img src="${p.foto}">
                <span><strong>${p.nome}</strong> curtiu uma publicação sua. ❤️</span>
            </div>
        `).join("");
}

// CRIAR PUBLICAÇÃO

document.getElementById("publishButton").addEventListener("click", () => {
    const imagem = document.getElementById("photoUrl").value.trim();
    const legenda = document.getElementById("caption").value.trim();

    if (!imagem) {
        alert("Adicione o endereço de uma imagem!");
        return;
    }

    publicacoes.unshift({
        id: Date.now(),
        usuario: "seu_perfil",
        avatar: pessoas[0].foto,
        imagem: imagem,
        legenda: legenda,
        curtidas: 0,
        curtido: false,
        comentarios: []
    });

    renderPosts();
    atualizarPerfil();

    document.getElementById("photoUrl").value = "";
    document.getElementById("caption").value = "";

    document.querySelector('[data-page="home"]').click();

    alert("Publicação criada com sucesso!");
});

// PERFIL

function atualizarPerfil() {
    const minhasPublicacoes = publicacoes.filter(
        p => p.usuario === "seu_perfil"
    );

    document.getElementById("profilePosts").textContent =
        minhasPublicacoes.length;

    document.getElementById("profileGrid").innerHTML =
        minhasPublicacoes.map(p => `
            <img src="${p.imagem}" onclick="abrirPost(${p.id})">
        `).join("");
}

// FECHAR MODAIS

document.querySelectorAll("[data-close]").forEach(botao => {
    botao.addEventListener("click", () => {
        document.getElementById(botao.dataset.close)
            .classList.remove("show");
    });
});

document.querySelectorAll(".overlay").forEach(overlay => {
    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            overlay.classList.remove("show");
        }
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".overlay").forEach(overlay => {
            overlay.classList.remove("show");
        });
    }
});

// INICIALIZAÇÃO

renderStories();
renderPosts();
renderSuggestions();
renderExplore();
renderReels();
renderContacts();
renderNotifications();
atualizarPerfil();