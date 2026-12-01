document.addEventListener('DOMContentLoaded', () => {
    const botoes = document.querySelectorAll('button');

    botoes.forEach((botao) => {
        const texto = botao.textContent.trim();

        if (texto === 'Publicar') {
            botao.addEventListener('click', () => {
                const caixaNova = document.querySelector('.new-post');
                const textoPost = caixaNova.querySelector('span').textContent.trim();

                const novoPost = document.createElement('article');
                novoPost.className = 'post';
                novoPost.innerHTML = `
                    <div class="post-header">
                        <div class="avatar">P</div>
                        <div>
                            <strong>Pedro</strong>
                            <span>Agora mesmo</span>
                        </div>  
                    </div>
                    <div class="post-text">${textoPost}</div>
                    <div class="post-actions">
                        <button>Curtir</button>
                        <button>Comentar</button>
                    </div>
                `;

                caixaNova.insertAdjacentElement('afterend', novoPost);
                ativarBotoesPost(novoPost);
            });
        }
    });

    document.querySelectorAll('.post').forEach(ativarBotoesPost);
});

function ativarBotoesPost(post) {
    const botoesPost = post.querySelectorAll('.post-actions button');

    botoesPost.forEach((btn) => {
        const acao = btn.textContent.trim();

        if (acao.includes('Curtir')) {
            btn.addEventListener('click', () => {
                if (btn.textContent.includes('Curtido')) {
                    btn.textContent = 'Curtir';
                    btn.style.backgroundColor = 'rgb(25, 97, 204)';
                } else {
                    btn.textContent = 'Curtido ❤️';
                    btn.style.backgroundColor = '#00a859';
                }
            });
        }

        if (acao.includes('Comentar')) {
            btn.addEventListener('click', () => {
                if (post.querySelector('.caixa-comentario')) return;

                const box = document.createElement('div');
                box.className = 'caixa-comentario';
                box.style.marginTop = '12px';
                box.style.display = 'flex';
                box.style.gap = '8px';

                const campo = document.createElement('input');
                campo.type = 'text';
                campo.placeholder = 'Escreva seu comentário...';
                campo.style.flex = '1';
                campo.style.padding = '8px';
                campo.style.borderRadius = '5px';
                campo.style.border = 'none';

                const btnEnviar = document.createElement('button');
                btnEnviar.textContent = 'Enviar';

                btnEnviar.addEventListener('click', () => {
                    if (campo.value.trim() !== '') {
                        const item = document.createElement('div');
                        item.style.marginTop = '10px';
                        item.style.padding = '10px';
                        item.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                        item.style.borderRadius = '6px';
                        item.style.fontSize = '14px';
                        item.innerHTML = `<strong>Pedro:</strong> ${campo.value}`;

                        post.appendChild(item);
                        box.remove();
                    }
                });

                box.appendChild(campo);
                box.appendChild(btnEnviar);
                post.appendChild(box);
                campo.focus();
            });
        }
    });
}
