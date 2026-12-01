document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('main');
    const secaoNovaPublicacao = document.querySelector('.new-post');
    const botaoPublicar = secaoNovaPublicacao.querySelector('button');
    const textoPensando = secaoNovaPublicacao.querySelector('span');

    // 1. Transformar "O que você está pensando?" num campo de texto interativo
    const inputPost = document.createElement('input');
    inputPost.type = 'text';
    inputPost.placeholder = 'O que você está pensando?';
    inputPost.style.cssText = 'border: 1px solid #dcdcdc; border-radius: 6px; padding: 6px 10px; margin-top: 6px; width: 100%; font-size: 0.9rem;';
    textoPensando.replaceWith(inputPost);

    // 2. Criar nova publicação ao clicar em "Publicar"
    botaoPublicar.addEventListener('click', () => {
        const conteudo = inputPost.value.trim();

        if (!conteudo) {
            alert('Escreva algo antes de publicar!');
            inputPost.focus();
            return;
        }

        const novoArtigo = document.createElement('article');
        novoArtigo.className = 'post';
        novoArtigo.innerHTML = `
            <div class="post-header">
                <div class="avatar">U</div>
                <div>
                    <strong>Utilizador Logado</strong>
                    <span>agora mesmo</span>
                </div>
            </div>
            <p class="post-text">${escaparHTML(conteudo)}</p>
            <div class="post-actions">
                <button type="button">Curtir</button>
                <button type="button">Comentar</button>
            </div>
        `;

        // Insere logo abaixo da área de nova publicação
        secaoNovaPublicacao.insertAdjacentElement('afterend', novoArtigo);
        inputPost.value = '';
    });

    // Permitir publicar pressionando Enter no campo de texto
    inputPost.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            botaoPublicar.click();
        }
    });

    // 3. Interações nos botões "Curtir" e "Comentar" (funciona também para posts novos)
    main.addEventListener('click', (event) => {
        const botao = event.target.closest('.post-actions button');
        if (!botao) return;

        const post = botao.closest('.post');
        const textoBotao = botao.textContent.trim();

        // Ação: Curtir
        if (textoBotao.startsWith('Curtir')) {
            const curtido = botao.classList.toggle('curtido');
            let curtidas = parseInt(botao.dataset.likes || '0', 10);

            if (curtido) {
                curtidas++;
                botao.style.backgroundColor = '#0d47a1';
                botao.textContent = `Curtir (${curtidas})`;
            } else {
                curtidas--;
                botao.style.backgroundColor = '#1877f2';
                botao.textContent = curtidas > 0 ? `Curtir (${curtidas})` : 'Curtir';
            }

            botao.dataset.likes = curtidas;
        }

        // Ação: Comentar
        if (textoBotao === 'Comentar') {
            let areaComentarios = post.querySelector('.area-comentarios');

            if (!areaComentarios) {
                areaComentarios = document.createElement('div');
                areaComentarios.className = 'area-comentarios';
                areaComentarios.style.cssText = 'margin-top: 14px; padding-top: 12px; border-top: 1px solid #eee;';
                areaComentarios.innerHTML = `
                    <div class="lista-comentarios" style="margin-bottom: 10px; font-size: 0.9rem;"></div>
                    <div style="display: flex; gap: 8px;">
                        <input type="text" placeholder="Escreva um comentário..." style="flex: 1; padding: 6px 10px; border: 1px solid #dcdcdc; border-radius: 6px;">
                        <button type="button" class="btn-enviar-comentario">Enviar</button>
                    </div>
                `;
                post.appendChild(areaComentarios);

                const inputComentario = areaComentarios.querySelector('input');
                const btnEnviar = areaComentarios.querySelector('.btn-enviar-comentario');
                const lista = areaComentarios.querySelector('.lista-comentarios');

                const adicionarComentario = () => {
                    const texto = inputComentario.value.trim();
                    if (!texto) return;

                    const item = document.createElement('p');
                    item.style.cssText = 'background: #f0f2f5; padding: 6px 10px; border-radius: 6px; margin-bottom: 6px;';
                    item.innerHTML = `<strong>Utilizador Logado:</strong> ${escaparHTML(texto)}`;
                    lista.appendChild(item);
                    inputComentario.value = '';
                };

                btnEnviar.addEventListener('click', adicionarComentario);
                inputComentario.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') adicionarComentario();
                });

                inputComentario.focus();
            } else {
                const estaOculto = areaComentarios.style.display === 'none';
                areaComentarios.style.display = estaOculto ? 'block' : 'none';
            }
        }
    });

    // Função auxiliar para evitar injeção de HTML nos textos digitados
    function escaparHTML(texto) {
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }
});