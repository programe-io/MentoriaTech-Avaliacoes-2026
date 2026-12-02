// Stories fictícios
const storiesDados = [
    { usuario: "seu_story", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
    { usuario: "viajante_br", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
    { usuario: "cafe.code", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150" },
    { usuario: "praia_piaui", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" },
    { usuario: "design.ui", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" }
];

// Posts iniciais de exemplo
const postsIniciais = [
    {
        id: 1,
        usuario: "praia_piaui",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
        imagem: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        legenda: "Fim de tarde perfeito no litoral! 🌊☀️ #verao #praia",
        curtidas: 128,
        curtido: false,
        salvo: false,
        comentarios: [
            { usuario: "viajante_br", texto: "Que lugar incrível!" }
        ]
    },
    {
        id: 2,
        usuario: "cafe.code",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
        imagem: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        legenda: "Construindo um clone do Instagram do zero com HTML, CSS e JS! 💻🚀",
        curtidas: 84,
        curtido: true,
        salvo: false,
        comentarios: []
    }
];

let posts = JSON.parse(localStorage.getItem('instaclone_posts')) || postsIniciais;

// Elementos
const storiesLista = document.getElementById('stories-lista');
const feedPosts = document.getElementById('feed-posts');
const modalPost = document.getElementById('modal-post');
const btnAbrirModal = document.getElementById('btn-abrir-modal');
const btnFecharModal = document.getElementById('btn-fechar-modal');
const formNovoPost = document.getElementById('form-novo-post');

function salvarNoNavegador() {
    localStorage.setItem('instaclone_posts', JSON.stringify(posts));
}

// Renderizar Stories
function renderizarStories() {
    storiesLista.innerHTML = storiesDados.map(story => `
        <div class="story-item">
            <div class="story-ring">
                <img src="${story.avatar}" alt="${story.usuario}">
            </div>
            <span>${story.usuario}</span>
        </div>
    `).join('');
}

// Renderizar Feed
function renderizarFeed() {
    feedPosts.innerHTML = '';

    posts.forEach(post => {
        const iconeLike = post.curtido ? '❤️' : '🤍';
        const iconeSalvar = post.salvo ? '🔖' : '📑';

        const comentariosHTML = post.comentarios.map(c => `
            <div><strong>${c.usuario}</strong> ${c.texto}</div>
        `).join('');

        const article = document.createElement('article');
        article.classList.add('post-card');
        article.innerHTML = `
            <div class="post-header">
                <img src="${post.avatar}" alt="${post.usuario}" class="avatar-mini">
                <strong>${post.usuario}</strong>
            </div>

            <div class="post-imagem-container" ondblclick="curtirDuploClique(${post.id}, this)">
                <img src="${post.imagem}" alt="Post de ${post.usuario}" class="post-imagem">
                <div class="coracao-animado">❤️</div>
            </div>

            <div class="post-corpo">
                <div class="post-acoes">
                    <div class="acoes-esquerda">
                        <button class="btn-icone" onclick="alternarLike(${post.id})">${iconeLike}</button>
                        <button class="btn-icone">💬</button>
                    </div>
                    <button class="btn-icone" onclick="alternarSalvar(${post.id})">${iconeSalvar}</button>
                </div>

                <div class="curtidas-texto">${post.curtidas} curtidas</div>
                <div class="legenda-texto"><strong>${post.usuario}</strong> ${post.legenda}</div>

                <div class="comentarios-lista">${comentariosHTML}</div>

                <form class="form-comentario" onsubmit="enviarComentario(event, ${post.id})">
                    <input type="text" placeholder="Adicione um comentário..." required>
                    <button type="submit">Publicar</button>
                </form>
            </div>
        `;

        feedPosts.appendChild(article);
    });
}

// Curtir pelo botão
function alternarLike(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    post.curtido = !post.curtido;
    post.curtidas += post.curtido ? 1 : -1;

    salvarNoNavegador();
    renderizarFeed();
}

// Curtir com duplo clique na foto
function curtirDuploClique(id, container) {
    const post = posts.find(p => p.id === id);
    const coracao = container.querySelector('.coracao-animado');

    coracao.classList.add('mostrar');
    setTimeout(() => coracao.classList.remove('mostrar'), 700);

    if (post && !post.curtido) {
        post.curtido = true;
        post.curtidas++;
        salvarNoNavegador();
        setTimeout(() => renderizarFeed(), 400);
    }
}

// Salvar postagem
function alternarSalvar(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    post.salvo = !post.salvo;
    salvarNoNavegador();
    renderizarFeed();
}

// Comentar
function enviarComentario(e, id) {
    e.preventDefault();
    const input = e.target.querySelector('input');
    const texto = input.value.trim();
    if (!texto) return;

    const post = posts.find(p => p.id === id);
    if (post) {
        post.comentarios.push({
            usuario: "voce",
            texto: texto
        });
        salvarNoNavegador();
        renderizarFeed();
    }
}

// Controle do Modal de Novo Post
btnAbrirModal.addEventListener('click', () => modalPost.classList.remove('hidden'));
btnFecharModal.addEventListener('click', () => modalPost.classList.add('hidden'));

formNovoPost.addEventListener('submit', (e) => {
    e.preventDefault();

    const usuario = document.getElementById('input-usuario').value.trim().replace('@', '');
    const imagem = document.getElementById('input-imagem').value.trim();
    const legenda = document.getElementById('input-legenda').value.trim();

    const novoPost = {
        id: Date.now(),
        usuario: usuario,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        imagem: imagem,
        legenda: legenda,
        curtidas: 0,
        curtido: false,
        salvo: false,
        comentarios: []
    };

    posts.unshift(novoPost);
    salvarNoNavegador();
    renderizarFeed();

    formNovoPost.reset();
    modalPost.classList.add('hidden');
});

// Inicializar app
renderizarStories();
renderizarFeed();