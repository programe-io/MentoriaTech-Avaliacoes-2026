// Chave para salvar os dados no navegador
const STORAGE_KEY = 'instaclone_posts_v1';

// Dados padrão caso seja o primeiro acesso
const postsPadrao = [
    {
        usuario: 'mari.viagens',
        avatar: 'https://pravatar.cc',
        imagem: 'https://unsplash.com',
        legenda: 'Fim de tarde perfeito para recarregar as energias! 🌊☀️',
        curtidas: 142,
        curtido: false,
        salvo: false,
        comentarios: [
            { usuario: 'ana.clara', texto: 'Que lugar incrível!' }
        ]
    },
    {
        usuario: 'cafe.codigo',
        avatar: 'https://pravatar.cc',
        imagem: 'https://unsplash.com',
        legenda: 'Mais um projeto saindo do papel com HTML, CSS e JS puro. 💻☕',
        curtidas: 89,
        curtido: true,
        salvo: true,
        comentarios: [
            { usuario: 'lucas_dev', texto: 'Setup limpo demais!' }
        ]
    }
];

// Carrega posts salvos no navegador ou usa os padrões
let posts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || postsPadrao;

function salvarNoNavegador() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

const feedEl = document.getElementById('feed');

// Renderiza todo o feed na tela
function renderizarFeed() {
    feedEl.innerHTML = '';

    posts.forEach((post, index) => {
        const postEl = document.createElement('article');
        postEl.className = 'post';

        const comentariosHTML = post.comentarios
            .map(c => `<p><strong>${escaparHTML(c.usuario)}</strong> ${escaparHTML(c.texto)}</p>`)
            .join('');

        postEl.innerHTML = `
            <div class="post-header">
                <img src="${post.avatar}" alt="${post.usuario}">
                <strong>${escaparHTML(post.usuario)}</strong>
            </div>

            <div class="post-image-wrapper" ondblclick="curtirDuploClique(${index}, this)">
                <img src="${post.imagem}" class="post-image" alt="Post" onerror="this.src='https://picsum.photos'">
                <div class="heart-overlay">❤️</div>
            </div>

            <div class="post-actions">
                <button class="action-btn ${post.curtido ? 'curtido' : ''}" onclick="alternarCurtida(${index})" title="Curtir">
                    ${post.curtido ? '❤️' : '🤍'}
                </button>
                <button class="action-btn" onclick="focarComentario(this)" title="Comentar">💬</button>
                <button class="action-btn" onclick="compartilharPost('${escaparHTML(post.usuario)}')" title="Enviar">🚀</button>
                <button class="action-btn" style="margin-left: auto;" onclick="alternarSalvar(${index})" title="Salvar">
                    ${post.salvo ? '🔖' : '📑'}
                </button>
            </div>

            <div class="post-info">
                <span class="likes-count">${post.curtidas} curtidas</span>
                <div class="caption"><strong>${escaparHTML(post.usuario)}</strong> ${escaparHTML(post.legenda)}</div>
                <div class="comments-list">${comentariosHTML}</div>
            </div>

            <form class="comment-form" onsubmit="adicionarComentario(event, ${index})">
                <input type="text" placeholder="Adicione um comentário..." required>
                <button type="submit">Publicar</button>
            </form>
        `;

        feedEl.appendChild(postEl);
    });
}

// Proteção simples contra injeção de HTML nos textos digitados
function escaparHTML(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

// 1. Curtir / Descurtir no botão
function alternarCurtida(index) {
    const post = posts[index];
    post.curtido = !post.curtido;
    post.curtidas += post.curtido ? 1 : -1;
    salvarNoNavegador();
    renderizarFeed();
}

// 2. Curtir com duplo clique na foto
function curtirDuploClique(index, wrapper) {
    const coracao = wrapper.querySelector('.heart-overlay');
    coracao.classList.add('animar');

    if (!posts[index].curtido) {
        posts[index].curtido = true;
        posts[index].curtidas += 1;
        salvarNoNavegador();
    }

    setTimeout(() => {
        coracao.classList.remove('animar');
        renderizarFeed();
    }, 600);
}

// 3. Salvar / Remover dos salvos
function alternarSalvar(index) {
    posts[index].salvo = !posts[index].salvo;
    salvarNoNavegador();
    renderizarFeed();
}

// 4. Compartilhar link simulado
function compartilharPost(usuario) {
    alert(`Link da publicação de @${usuario} copiado para a área de transferência!`);
}

// 5. Focar no campo de comentário
function focarComentario(botao) {
    const postEl = botao.closest('.post');
    postEl.querySelector('.comment-form input').focus();
}

// 6. Adicionar comentário
function adicionarComentario(evento, index) {
    evento.preventDefault();
    const input = evento.target.querySelector('input');
    const texto = input.value.trim();

    if (texto) {
        posts[index].comentarios.push({
            usuario: 'voce',
            texto: texto
        });
        salvarNoNavegador();
        renderizarFeed();
    }
}

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    const btnAbrir = document.getElementById('abrir-novo-post');
    const boxNovoPost = document.getElementById('box-novo-post');
    const btnPublicar = document.getElementById('btn-publicar');

    // Abrir/Fechar formulário de novo post
    btnAbrir.addEventListener('click', () => {
        boxNovoPost.classList.toggle('aberto');
    });

    // Publicar novo post
    btnPublicar.addEventListener('click', () => {
        const usuario = document.getElementById('input-usuario').value.trim() || 'usuario';
        const imagem = document.getElementById('input-imagem').value.trim() || 'https://picsum.photos';
        const legenda = document.getElementById('input-legenda').value.trim();

        posts.unshift({
            usuario: usuario,
            avatar: 'https://pravatar.cc',
            imagem: imagem,
            legenda: legenda,
            curtidas: 1,
            curtido: true,
            salvo: false,
            comentarios: []
        });

        salvarNoNavegador();
        document.getElementById('input-imagem').value = '';
        document.getElementById('input-legenda').value = '';
        boxNovoPost.classList.remove('aberto');
        renderizarFeed();
    });

    // 7. MODO ESCURO (DARK MODE) COM MEMÓRIA
    const btnTema = document.getElementById('btn-tema');
    if (localStorage.getItem('insta_tema') === 'escuro') {
        document.body.classList.add('dark-mode');
        if (btnTema) btnTema.textContent = '☀️';
    }

    if (btnTema) {
        btnTema.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const escuroAtivo = document.body.classList.contains('dark-mode');
            btnTema.textContent = escuroAtivo ? '☀️' : '🌙';
            localStorage.setItem('insta_tema', escuroAtivo ? 'escuro' : 'claro');
        });
    }

    // 8. CLIQUE NOS STORIES
    document.querySelectorAll('.story').forEach(story => {
        story.addEventListener('click', () => {
            const nome = story.querySelector('span').textContent;
            alert(`Visualizando story de ${nome} 📸`);
        });
    });

    renderizarFeed();
});
