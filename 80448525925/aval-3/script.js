document.addEventListener('DOMContentLoaded', () => {
    const feed = document.querySelector('#feed');
    const modal = document.querySelector('#modal-post');
    const btnAbrirModal = document.querySelector('#btn-abrir-modal');
    const btnFecharModal = document.querySelector('#btn-fechar-modal');
    const formNovoPost = document.querySelector('#form-novo-post');

    // 1. Controle do Modal de Nova Publicação
    btnAbrirModal.addEventListener('click', () => modal.classList.remove('oculto'));
    btnFecharModal.addEventListener('click', () => modal.classList.add('oculto'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('oculto');
    });

    // 2. Criar Nova Publicação
    formNovoPost.addEventListener('submit', (e) => {
        e.preventDefault();
        const urlInput = document.querySelector('#url-imagem').value.trim();
        const localInput = document.querySelector('#local-post').value.trim();
        const legendaInput = document.querySelector('#legenda-post').value.trim();

        // Gera uma imagem aleatória caso o usuário não informe uma URL
        const imagemFinal = urlInput || `https://picsum.photos{Date.now()}/600/600`;

        const novoPost = criarPostHTML('voce.dev', localInput, imagemFinal, legendaInput);
        feed.prepend(novoPost);

        formNovoPost.reset();
        modal.classList.add('oculto');
    });

    // 3. Interações nos Posts (Curtir, Salvar, Focar Comentário)
    feed.addEventListener('click', (e) => {
        const post = e.target.closest('.post');
        if (!post) return;

        // Botão de Curtir
        const btnLike = e.target.closest('.btn-like');
        if (btnLike) {
            alternarCurtida(post);
        }

        // Botão de Salvar (Bookmark)
        const btnSalvar = e.target.closest('.btn-salvar');
        if (btnSalvar) {
            const salvo = btnSalvar.dataset.saved === 'true';
            btnSalvar.dataset.saved = !salvo;
            btnSalvar.textContent = !salvo ? '📌' : '🔖';
        }

        // Botão de Balão de Comentário (foca no campo de texto)
        if (e.target.closest('.btn-focar-comentario')) {
            post.querySelector('.form-comentario input').focus();
        }
    });

    // 4. Duplo Clique na Foto para Curtir (igual ao Instagram)
    feed.addEventListener('dblclick', (e) => {
        const imgContainer = e.target.closest('.post-img-container');
        if (!imgContainer) return;

        const post = imgContainer.closest('.post');
        const btnLike = post.querySelector('.btn-like');
        const coracao = imgContainer.querySelector('.coracao-overlay');

        // Só adiciona curtida se ainda não estiver curtido
        if (btnLike.dataset.liked === 'false') {
            alternarCurtida(post);
        }

        // Anima o coração grande no centro da foto
        coracao.classList.add('animar');
        setTimeout(() => coracao.classList.remove('animar'), 700);
    });

    // 5. Adicionar Comentários
    feed.addEventListener('submit', (e) => {
        if (e.target.classList.contains('form-comentario')) {
            e.preventDefault();
            const input = e.target.querySelector('input');
            const texto = input.value.trim();
            if (!texto) return;

            const lista = e.target.closest('.post').querySelector('.comentarios-lista');
            const li = document.createElement('li');
            li.innerHTML = `<strong>voce.dev</strong> `;
            li.appendChild(document.createTextNode(texto));
            lista.appendChild(li);

            input.value = '';
        }
    });

    // Função auxiliar para alternar estado de curtida
    function alternarCurtida(post) {
        const btnLike = post.querySelector('.btn-like');
        const countSpan = post.querySelector('.like-count');
        let total = parseInt(countSpan.textContent);
        const jaCurtiu = btnLike.dataset.liked === 'true';

        if (jaCurtiu) {
            btnLike.dataset.liked = 'false';
            btnLike.textContent = '🤍';
            countSpan.textContent = total - 1;
        } else {
            btnLike.dataset.liked = 'true';
            btnLike.textContent = '❤️';
            countSpan.textContent = total + 1;
        }
    }

    // Função auxiliar para montar um novo post
    function criarPostHTML(usuario, local, imgUrl, legenda) {
        const article = document.createElement('article');
        article.className = 'post';

        article.innerHTML = `
            <div class="post-header">
                <div class="user-info">
                    <img src="https://picsum.photos" alt="Avatar" class="avatar">
                    <div>
                        <strong>${usuario}</strong>
                        ${local ? `<span class="local">${local}</span>` : ''}
                    </div>
                </div>
                <span class="opcoes">•••</span>
            </div>
            <div class="post-img-container">
                <img src="${imgUrl}" alt="Foto publicada" class="post-img">
                <div class="coracao-overlay">❤️</div>
            </div>
            <div class="post-footer">
                <div class="acoes">
                    <div class="acoes-esquerda">
                        <button class="btn-like" data-liked="false" aria-label="Curtir">🤍</button>
                        <button class="btn-focar-comentario" aria-label="Comentar">💬</button>
                        <button aria-label="Compartilhar">✈️</button>
                    </div>
                    <button class="btn-salvar" data-saved="false" aria-label="Salvar">🔖</button>
                </div>
                <p class="curtidas">Curtido por <strong>voce.dev</strong> e <strong>outras <span class="like-count">0</span> pessoas</strong></p>
                <p class="legenda"><strong>${usuario}</strong> <span class="legenda-texto"></span></p>
                <ul class="comentarios-lista"></ul>
                <span class="tempo">AGORA MESMO</span>
                <form class="form-comentario">
                    <input type="text" placeholder="Adicione um comentário..." required>
                    <button type="submit">Publicar</button>
                </form>
            </div>
        `;

        article.querySelector('.legenda-texto').textContent = legenda;
        return article;
    }
});
