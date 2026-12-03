
const postForm = document.getElementById('post-form');
const postInput = document.getElementById('post-input');
const postsContainer = document.getElementById('posts');

// CRIAR PUBLICAÇÃO

postForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const texto = postInput.value.trim();

    if (texto === '') return;

    const post = document.createElement('article');

    post.className = 'post';

    const header = document.createElement('div');
    header.className = 'post-header';

    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = 'K';

    const info = document.createElement('div');
    info.className = 'user-info';

    const nome = document.createElement('strong');
    nome.textContent = 'Kevin';

    const tempo = document.createElement('span');
    tempo.textContent = 'Agora mesmo';

    info.append(nome, tempo);
    header.append(avatar, info);

    const textoPost = document.createElement('p');
    textoPost.className = 'post-text';
    textoPost.textContent = texto;

    const actions = document.createElement('div');
    actions.className = 'post-actions';

    const like = document.createElement('button');
    like.className = 'like-button';
    like.innerHTML = '♡ <span>0</span>';

    const comment = document.createElement('button');
    comment.className = 'comment-button';
    comment.textContent = '💬 Comentar';

    const share = document.createElement('button');
    share.className = 'share-button';
    share.textContent = '↗';

    actions.append(like, comment, share);

    const comments = document.createElement('div');
    comments.className = 'comments';

    post.append(header, textoPost, actions, comments);

    postsContainer.prepend(post);

    postInput.value = '';
});

// CURTIR PUBLICAÇÕES

postsContainer.addEventListener('click', function(event) {

    const button = event.target.closest('.like-button');

    if (!button) return;

    const liked = button.classList.toggle('liked');

    const counter = button.querySelector('span');

    let likes = Number(counter.textContent);

    likes = liked ? likes + 1 : likes - 1;

    counter.textContent = likes;

    button.firstChild.textContent = liked ? '♥ ' : '♡ ';
});

// COMENTÁRIOS

postsContainer.addEventListener('click', function(event) {

    const button = event.target.closest('.comment-button');

    if (!button) return;

    const post = button.closest('.post');
    const comments = post.querySelector('.comments');

    const comentario = prompt('Escreva seu comentário:');

    if (!comentario || !comentario.trim()) return;

    const novoComentario = document.createElement('p');

    const nome = document.createElement('strong');
    nome.textContent = 'Kevin: ';

    novoComentario.append(nome, document.createTextNode(comentario.trim()));

    comments.appendChild(novoComentario);
});

// COMPARTILHAR

postsContainer.addEventListener('click', async function(event) {

    const button = event.target.closest('.share-button');

    if (!button) return;

    const post = button.closest('.post');
    const texto = post.querySelector('.post-text').textContent;

    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Publicação no loop.',
                text: texto
            });
        } catch (error) {
            // Compartilhamento cancelado.
        }
    } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(texto);
        alert('Texto copiado!');
    } else {
        alert(texto);
    }
});

// SEGUIR PESSOAS

document.querySelectorAll('.suggestion button').forEach(button => {

    button.addEventListener('click', function() {

        if (button.textContent === 'Seguir') {
            button.textContent = 'Seguindo';
        } else {
            button.textContent = 'Seguir';
        }

    });

});
