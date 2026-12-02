// Dados iniciais de exemplo
const postsExemplo = [
    {
        id: 1,
        autor: "Ana Silva",
        horario: "Hoje às 14:20",
        texto: "Acabei de criar meu próprio mini feed social usando HTML, CSS e JavaScript puro! 🚀",
        curtidas: 4,
        curtidoPorMim: false,
        comentarios: [
            { autor: "Lucas", texto: "Ficou muito bom!" }
        ]
    },
    {
        id: 2,
        autor: "Dev_Piauí",
        horario: "Hoje às 12:05",
        texto: "Nada como um café e código limpo para começar bem a tarde. ☕💻",
        curtidas: 12,
        curtidoPorMim: true,
        comentarios: []
    }
];

let posts = JSON.parse(localStorage.getItem('mini_feed_posts')) || postsExemplo;

// Elementos do DOM
const formPost = document.getElementById('form-post');
const inputAutor = document.getElementById('input-autor');
const inputTexto = document.getElementById('input-texto');
const contadorCaracteres = document.getElementById('contador-caracteres');
const feedLista = document.getElementById('feed-lista');

// Salvar no navegador
function salvarDados() {
    localStorage.setItem('mini_feed_posts', JSON.stringify(posts));
}

// Atualizar contador de caracteres restantes
inputTexto.addEventListener('input', () => {
    const restantes = 280 - inputTexto.value.length;
    contadorCaracteres.textContent = restantes;
    contadorCaracteres.style.color = restantes < 30 ? '#e0245e' : '#65676b';
});

// Criar nova postagem
formPost.addEventListener('submit', (e) => {
    e.preventDefault();

    const agora = new Date();
    const horaFormatada = `Hoje às ${agora.getHours().toString().padStart(2, '0')}:${agora.getMinutes().toString().padStart(2, '0')}`;

    const novoPost = {
        id: Date.now(),
        autor: inputAutor.value.trim(),
        horario: horaFormatada,
        texto: inputTexto.value.trim(),
        curtidas: 0,
        curtidoPorMim: false,
        comentarios: []
    };

    posts.unshift(novoPost);
    salvarDados();
    renderizarFeed();

    inputTexto.value = '';
    contadorCaracteres.textContent = '280';
});

// Curtir ou descurtir um post
function alternarCurtida(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    if (post.curtidoPorMim) {
        post.curtidas--;
        post.curtidoPorMim = false;
    } else {
        post.curtidas++;
        post.curtidoPorMim = true;
    }

    salvarDados();
    renderizarFeed();
}

// Adicionar comentário em um post
function adicionarComentario(e, id) {
    e.preventDefault();
    const inputComentario = e.target.querySelector('input');
    const textoComentario = inputComentario.value.trim();

    if (!textoComentario) return;

    const post = posts.find(p => p.id === id);
    if (post) {
        post.comentarios.push({
            autor: inputAutor.value.trim() || "Visitante",
            texto: textoComentario
        });
        salvarDados();
        renderizarFeed();
    }
}

// Renderizar todas as postagens na tela
function renderizarFeed() {
    feedLista.innerHTML = '';

    posts.forEach(post => {
        const inicial = post.autor.charAt(0);
        const classeCurtido = post.curtidoPorMim ? 'curtido' : '';
        const iconeCoracao = post.curtidoPorMim ? '❤️' : '🤍';

        const comentariosHTML = post.comentarios.map(c => `
            <div class="comentario-item">
                <strong>${c.autor}:</strong> ${c.texto}
            </div>
        `).join('');

        const card = document.createElement('article');
        card.classList.add('post-card');
        card.innerHTML = `
            <div class="post-header">
                <div class="avatar">${inicial}</div>
                <div class="autor-info">
                    <h3>${post.autor}</h3>
                    <span>${post.horario}</span>
                </div>
            </div>
            <p class="post-conteudo">${post.texto}</p>
            <div class="post-acoes">
                <button class="btn-acao ${classeCurtido}" onclick="alternarCurtida(${post.id})">
                    ${iconeCoracao} ${post.curtidas} Curtir
                </button>
                <span class="btn-acao">💬 ${post.comentarios.length} Comentários</span>
            </div>
            <div class="comentarios-secao">
                ${comentariosHTML}
                <form class="form-comentario" onsubmit="adicionarComentario(event, ${post.id})">
                    <input type="text" placeholder="Escreva um comentário..." required>
                    <button type="submit">Enviar</button>
                </form>
            </div>
        `;

        feedLista.appendChild(card);
    });
}

// Inicializa o feed
renderizarFeed();