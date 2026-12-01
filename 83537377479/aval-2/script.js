document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('main');
    const btnPublicar = document.querySelector('.new-post button');

    // 1. CRIAR NOVA PUBLICAÇÃO AO CLICAR EM "PUBLICAR"
    btnPublicar.addEventListener('click', () => {
        const texto = prompt('O que você está pensando?');

        if (texto && texto.trim() !== '') {
            const novoPost = document.createElement('article');
            novoPost.classList.add('post');

            novoPost.innerHTML = `
                <div class="post-header">
                    <div class="avatar">U</div>
                    <div>
                        <strong>Usuário</strong>
                        <span>agora mesmo</span>
                    </div>
                </div>
                <p class="post-text">${texto}</p>
                <div class="post-actions">
                    <button class="btn-curtir">Curtir (0)</button>
                    <button class="btn-comentar">Comentar</button>
                </div>
            `;

            // Insere o novo post logo abaixo da área de nova publicação
            const areaNovaPublicacao = document.querySelector('.new-post');
            areaNovaPublicacao.insertAdjacentElement('afterend', novoPost);
        }
    });

    // 2. INTERAÇÃO NOS BOTÕES "CURTIR" E "COMENTAR"
    main.addEventListener('click', (evento) => {
        const botao = evento.target;

        // Lógica do botão Curtir
        if (botao.tagName === 'BUTTON' && botao.textContent.includes('Curtir')) {
            let curtidas = parseInt(botao.dataset.curtidas || '0', 10);
            const jaCurtiu = botao.dataset.curtiu === 'true';

            if (!jaCurtiu) {
                curtidas++;
                botao.dataset.curtiu = 'true';
                botao.style.backgroundColor = '#0d47a1';
            } else {
                curtidas--;
                botao.dataset.curtiu = 'false';
                botao.style.backgroundColor = '#1877f2';
            }

            botao.dataset.curtidas = curtidas;
            botao.textContent = curtidas > 0 ? `Curtir (${curtidas})` : 'Curtir';
        }

        // Lógica do botão Comentar
        if (botao.tagName === 'BUTTON' && botao.textContent === 'Comentar') {
            const comentario = prompt('Escreva seu comentário:');
            if (comentario && comentario.trim() !== '') {
                const post = botao.closest('.post');
                const pComentario = document.createElement('p');
                pComentario.style.marginTop = '10px';
                pComentario.style.padding = '8px 12px';
                pComentario.style.backgroundColor = '#f0f2f5';
                pComentario.style.borderRadius = '6px';
                pComentario.style.fontSize = '14px';
                pComentario.innerHTML = `<strong>Usuário:</strong> ${comentario}`;
                post.appendChild(pComentario);
            }
        }
    });
});