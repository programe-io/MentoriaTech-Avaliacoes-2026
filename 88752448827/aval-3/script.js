document.addEventListener('DOMContentLoaded', () => {
    const feedWrapper = document.querySelector('.feed-wrapper');

    // Escapa caracteres HTML para evitar injeção de código nos comentários
    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Formata números com ponto de milhar (ex: 1482 -> 1.482)
    function formatNumber(num) {
        return num.toLocaleString('pt-BR');
    }

    // 1. Alternar curtida e atualizar contador
    function toggleLike(post, forceLike = false) {
        const likeBtn = post.querySelector('.left-icons .icon-btn');
        const likesCountEl = post.querySelector('.likes-count');
        let currentLikes = parseInt(likesCountEl.textContent.replace(/\D/g, ''), 10) || 0;
        const isAlreadyLiked = likeBtn.classList.contains('liked');

        if (forceLike && isAlreadyLiked) return;

        if (!isAlreadyLiked) {
            likeBtn.classList.add('liked');
            likeBtn.textContent = '♥';
            currentLikes += 1;
        } else {
            likeBtn.classList.remove('liked');
            likeBtn.textContent = '♡';
            currentLikes -= 1;
        }

        likesCountEl.textContent = `${formatNumber(currentLikes)} curtidas`;
    }

    // 2. Eventos nos posts (Curtir, Duplo clique na foto, Salvar e Comentar)
    feedWrapper.addEventListener('click', (event) => {
        const post = event.target.closest('.post');
        if (!post) return;

        // Botão de Curtir (primeiro botão de .left-icons)
        const likeBtn = post.querySelector('.left-icons .icon-btn');
        if (event.target === likeBtn) {
            toggleLike(post);
        }

        // Botão de Salvar (botão direito em .action-icons)
        const saveBtn = post.querySelector('.action-icons > .icon-btn');
        if (event.target === saveBtn) {
            const isSaved = saveBtn.classList.toggle('saved');
            saveBtn.style.opacity = isSaved ? '1' : '0.6';
            alert(isSaved ? 'Publicação salva na sua coleção!' : 'Removida dos itens salvos.');
        }

        // Botão de Publicar comentário
        if (event.target.closest('.add-comment button')) {
            const input = post.querySelector('.add-comment input');
            const text = input.value.trim();
            if (!text) return;

            const commentEl = document.createElement('div');
            commentEl.className = 'caption';
            commentEl.innerHTML = `<strong>clara.mendes</strong> ${escapeHTML(text)}`;

            const viewCommentsEl = post.querySelector('.view-comments');
            viewCommentsEl.insertAdjacentElement('beforebegin', commentEl);

            input.value = '';
        }
    });

    // Duplo clique na imagem do post para curtir
    feedWrapper.addEventListener('dblclick', (event) => {
        const postImg = event.target.closest('.post-image');
        if (!postImg) return;

        const post = postImg.closest('.post');
        toggleLike(post, true);
    });

    // Enviar comentário ao pressionar Enter
    feedWrapper.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && event.target.matches('.add-comment input')) {
            event.preventDefault();
            const post = event.target.closest('.post');
            post.querySelector('.add-comment button').click();
        }
    });

    // 3. Visualização rápida de Stories
    const storyItems = document.querySelectorAll('.story-item');
    storyItems.forEach((story) => {
        story.addEventListener('click', () => {
            const username = story.querySelector('span').textContent;
            story.querySelector('.story-ring').style.background = '#dbdbdb';
            alert(`Visualizando o story de @${username}`);
        });
    });

    // 4. Botão "Seguir / Seguindo" no painel de sugestões
    const followLinks = document.querySelectorAll('.follow-link');
    followLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            if (link.textContent === 'Seguir') {
                link.textContent = 'Seguindo';
                link.style.color = '#262626';
            } else {
                link.textContent = 'Seguir';
                link.style.color = '#0095f6';
            }
        });
    });
});