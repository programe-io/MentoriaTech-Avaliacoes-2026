document.addEventListener('DOMContentLoaded', () => {
    const formPost = document.querySelector('#form-post');
    const textoPost = document.querySelector('#texto-post');
    const contadorCaracteres = document.querySelector('#contador-caracteres');
    const feedContainer = document.querySelector('#feed-container');

    // 1. Atualiza o contador de caracteres restantes
    textoPost.addEventListener('input', () => {
        const restantes = 280 - textoPost.value.length;
        contadorCaracteres.textContent = restantes;
        contadorCaracteres.style.color = restantes < 30 ? '#dc2626' : '#65676b';
    });

    // 2. Cria uma nova postagem no topo do feed
    formPost.addEventListener('submit', (e) => {
        e.preventDefault();
        const conteudo = textoPost.value.trim();
        if (!conteudo) return;

        const novoPost = criarElementoPost('Você', '@usuario_dev', conteudo);
        feedContainer.prepend(novoPost);

        formPost.reset();
        contadorCaracteres.textContent = '280';
    });

    // 3. Delegação de eventos para Curtir, Comentar e Deletar em qualquer post
    feedContainer.addEventListener('click', (e) => {
        const postCard = e.target.closest('.post-card');
        if (!postCard) return;

        // Botão de Curtir
        const btnCurtir = e.target.closest('.btn-curtir');
        if (btnCurtir) {
            const contagemSpan = btnCurtir.querySelector('.contagem');
            let curtidas = parseInt(contagemSpan.textContent);
            const jaCurtiu = btnCurtir.dataset.curtido === 'true';

            if (jaCurtiu) {
                curtidas--;
                btnCurtir.dataset.curtido = 'false';
                btnCurtir.classList.remove('curtido');
                btnCurtir.innerHTML = `🤍 <span class="contagem">${curtidas}</span>`;
            } else {
                curtidas++;
                btnCurtir.dataset.curtido = 'true';
                btnCurtir.classList.add('curtido');
                btnCurtir.innerHTML = `❤️ <span class="contagem">${curtidas}</span>`;
            }
        }

        // Botão de Mostrar/Ocultar Comentários
        const btnComentarToggle = e.target.closest('.btn-comentar-toggle');
        if (btnComentarToggle) {
            const areaComentarios = postCard.querySelector('.comentarios-area');
            areaComentarios.classList.toggle('oculto');
        }

        // Botão de Excluir Post
        if (e.target.closest('.btn-deletar')) {
            postCard.remove();
        }
    });

    // 4. Envio de novos comentários
    feedContainer.addEventListener('submit', (e) => {
        if (e.target.classList.contains('form-comentario')) {
            e.preventDefault();
            const input = e.target.querySelector('input');
            const textoComentario = input.value.trim();
            if (!textoComentario) return;

            const postCard = e.target.closest('.post-card');
            const lista = postCard.querySelector('.lista-comentarios');
            const contadorSpan = postCard.querySelector('.contagem-comentarios');

            const novoLi = document.createElement('li');
            novoLi.innerHTML = `<strong>@usuario_dev:</strong> `;
            novoLi.appendChild(document.createTextNode(textoComentario));
            lista.appendChild(novoLi);

            contadorSpan.textContent = lista.children.length;
            input.value = '';
        }
    });

    // Função auxiliar para montar o HTML seguro de um novo post
    function criarElementoPost(nome, handle, texto) {
        const article = document.createElement('article');
        article.className = 'post-card';

        article.innerHTML = `
            <div class="post-header">
                <div>
                    <strong>${nome}</strong>
                    <span class="handle">${handle} · agora mesmo</span>
                </div>
                <button class="btn-deletar" title="Excluir post" aria-label="Excluir post">🗑️</button>
            </div>
            <p class="post-texto"></p>
            <div class="post-acoes">
                <button class="btn-curtir" data-curtido="false">🤍 <span class="contagem">0</span></button>
                <button class="btn-comentar-toggle">💬 Comentar (<span class="contagem-comentarios">0</span>)</button>
            </div>
            <div class="comentarios-area oculto">
                <ul class="lista-comentarios"></ul>
                <form class="form-comentario">
                    <input type="text" placeholder="Escreva um comentário..." required>
                    <button type="submit">Enviar</button>
                </form>
            </div>
        `;

        // Insere o texto usando textContent para evitar problemas de segurança (XSS)
        article.querySelector('.post-texto').textContent = texto;
        return article;
    }
});
