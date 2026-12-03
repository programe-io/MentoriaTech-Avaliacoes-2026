
const posts = document.getElementById('posts');
const form = document.getElementById('post-form');
const input = document.getElementById('post-input');

// CURTIR PUBLICAÇÕES

posts.addEventListener('click', function(event) {
    const button = event.target.closest('.like-button');

    if (!button) return;

    button.classList.toggle('liked');

    button.textContent = button.classList.contains('liked')
        ? '♥'
        : '♡';

    const post = button.closest('.post');
    const likes = post.querySelector('.likes');

    let quantidade = Number(
        likes.dataset.count ||
        likes.textContent.match(/\d+/)?.[0] ||
        0
    );

    quantidade += button.classList.contains('liked') ? 1 : -1;

    likes.dataset.count = quantidade;
    likes.textContent = quantidade + ' curtidas';
});

// SALVAR PUBLICAÇÃO

posts.addEventListener('click', function(event) {
    const button = event.target.closest('.save-button');

    if (!button) return;

    button.classList.toggle('saved');
    button.textContent = button.classList.contains('saved') ? '▣' : '♧';
});

// COMENTAR

posts.addEventListener('click', function(event) {
    const button = event.target.closest('.comment-button');

    if (!button) return;

    const comentario = prompt('Digite seu comentário:');

    if (!comentario || !comentario.trim()) return;

    const post = button.closest('.post');
    let comentarios = post.querySelector('.user-comments');

    if (!comentarios) {
        comentarios = document.createElement('div');
        comentarios.className = 'user-comments';
        comentarios.style.fontSize = '12px';
        comentarios.style.marginTop = '10px';
        post.querySelector('.post-details').appendChild(comentarios);
    }

    const novoComentario = document.createElement('p');
    novoComentario.textContent = 'kevin: ' + comentario.trim();

    comentarios.appendChild(novoComentario);
});

// CRIAR PUBLICAÇÃO

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const texto = input.value.trim();

    if (!texto) return;

    const post = document.createElement('article');
    post.className = 'post';

    post.innerHTML = `
        <div class="post-header">
            <img src="https://i.pravatar.cc/100?img=12" class="avatar" alt="">
            <strong>kevin</strong>
            <span class="post-time">• agora</span>
            <button class="more-post">•••</button>
        </div>

        <p style="font-size: 13px; line-height: 1.7; margin: 15px 0;">
            ${escapeHTML(texto)}
        </p>

        <div class="post-actions">
            <button class="like-button">♡</button>
            <button class="comment-button">♧</button>
            <button class="share-button">➤</button>
            <button class="save-button">♧</button>
        </div>

        <div class="post-details">
            <strong class="likes" data-count="0">0 curtidas</strong>
        </div>
    `;

    posts.prepend(post);
    input.value = '';
});

// PROTEGER O TEXTO DAS PUBLICAÇÕES

function escapeHTML(text) {
    return text.replace(/[&<>"']/g, function(char) {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };

        return entities[char];
    });
}

// SEGUIR PESSOAS

document.querySelectorAll('.follow-button').forEach(button => {
    button.addEventListener('click', function() {
        const seguindo = button.textContent === 'Seguindo';

        button.textContent = seguindo ? 'Seguir' : 'Seguindo';
    });
});

// COMPARTILHAR

posts.addEventListener('click', async function(event) {
    const button = event.target.closest('.share-button');

    if (!button) return;

    const texto = button.closest('.post')
        .querySelector('.post-details p')?.textContent || 'Veja esta publicação!';

    try {
        if (navigator.share) {
            await navigator.share({ text: texto });
        } else {
            await navigator.clipboard.writeText(texto);
            alert('Texto copiado!');
        }
    } catch (error) {
        console.log('Compartilhamento cancelado.');
    }
});

// STORIES

document.querySelectorAll('.story').forEach(story => {
    story.addEventListener('click', function() {
        const nome = story.querySelector('span').textContent;
        alert('Você abriu o story de ' + nome);
    });
});
