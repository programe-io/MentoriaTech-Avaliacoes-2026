// Seleção de elementos principais
const btnPublish = document.getElementById('btn-publish');
const postInput = document.getElementById('post-input');
const feedContainer = document.getElementById('feed-container');

// 1. Publicar novo post no topo do feed
btnPublish.addEventListener('click', () => {
    const texto = postInput.value.trim();

    if (texto === '') {
        alert('Digite algo antes de publicar!');
        return;
    }

    const novoPost = document.createElement('article');
    novoPost.classList.add('post');

    novoPost.innerHTML = `
        <div class="post-header">
            <div class="avatar">U</div>
            <div>
                <strong>Usuário Logado</strong>
                <span>agora mesmo</span>
            </div>
        </div>
        <p class="post-text">${texto}</p>
        <div class="post-actions">
            <button class="btn-like" data-likes="0">Curtir (0)</button>
            <button class="btn-comment">Comentar</button>
        </div>
        <div class="comments-list"></div>
    `;

    // Adiciona o novo post no início do feed e limpa o campo de texto
    feedContainer.prepend(novoPost);
    postInput.value = '';
});

// 2. Delegação de eventos para Curtir e Comentar (funciona também nos posts criados dinamicamente)
feedContainer.addEventListener('click', (event) => {
    const target = event.target;

    // Botão Curtir
    if (target.classList.contains('btn-like')) {
        let likes = parseInt(target.getAttribute('data-likes'));
        const jaCurtiu = target.classList.toggle('liked');

        likes = jaCurtiu ? likes + 1 : likes - 1;
        target.setAttribute('data-likes', likes);
        target.textContent = jaCurtiu ? `Curtido (${likes})` : `Curtir (${likes})`;
    }

    // Botão Comentar
    if (target.classList.contains('btn-comment')) {
        const comentario = prompt('Escreva seu comentário:');
        if (comentario && comentario.trim() !== '') {
            const post = target.closest('.post');
            const commentsList = post.querySelector('.comments-list');

            const p = document.createElement('p');
            p.innerHTML = `<strong>Usuário Logado:</strong> ${comentario.trim()}`;
            commentsList.appendChild(p);
        }
    }
});