document.addEventListener('DOMContentLoaded', () => {
    const feedContainer = document.querySelector('.feed-container');
    const composeTextarea = document.querySelector('.compose-box textarea');
    const publishBtn = document.querySelector('.btn-post');

    // Escapa caracteres HTML para evitar injeção de código
    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // 1. Publicar novo post
    publishBtn.addEventListener('click', () => {
        const text = composeTextarea.value.trim();
        if (!text) return;

        const newPost = document.createElement('article');
        newPost.className = 'card post';
        newPost.innerHTML = `
            <div class="post-header">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Você" class="avatar">
                <div class="user-meta">
                    <strong>Você</strong>
                    <span>@voce · Agora</span>
                </div>
            </div>
            <p class="post-text">${escapeHTML(text)}</p>
            <div class="post-actions">
                <button type="button" class="action-btn">♡ 0</button>
                <button type="button" class="action-btn">💬 0</button>
                <button type="button" class="action-btn">↗ Compartilhar</button>
            </div>
        `;

        // Insere logo abaixo da caixa de publicação
        const composeBox = document.querySelector('.compose-box');
        composeBox.insertAdjacentElement('afterend', newPost);

        composeTextarea.value = '';
    });

    // Atalho Ctrl+Enter ou Cmd+Enter para publicar
    composeTextarea.addEventListener('keydown', (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
            publishBtn.click();
        }
    });

    // 2. Interações nos posts (Curtir, Comentar e Compartilhar) via delegação de eventos
    feedContainer.addEventListener('click', (event) => {
        const btn = event.target.closest('.action-btn');
        if (!btn) return;

        const btnText = btn.textContent.trim();

        // Curtir / Descurtir
        if (btnText.startsWith('♡') || btnText.startsWith('♥')) {
            const isLiked = btn.classList.toggle('liked');
            const currentCount = parseInt(btnText.replace(/\D/g, ''), 10) || 0;
            const newCount = isLiked ? currentCount + 1 : currentCount - 1;
            btn.textContent = `${isLiked ? '♥' : '♡'} ${newCount}`;
        }

        // Comentar
        else if (btnText.startsWith('💬')) {
            const comment = prompt('Escreva seu comentário:');
            if (comment && comment.trim()) {
                const currentCount = parseInt(btnText.replace(/\D/g, ''), 10) || 0;
                btn.textContent = `💬 ${currentCount + 1}`;
            }
        }

        // Compartilhar
        else if (btnText.startsWith('↗')) {
            const post = btn.closest('.post');
            const author = post.querySelector('.user-meta strong').textContent;
            alert(`Publicação de ${author} copiada para a área de transferência!`);
        }
    });
});