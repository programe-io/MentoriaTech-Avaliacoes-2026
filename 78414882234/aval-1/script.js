// Seleciona o formulário e a área do feed
const formPost = document.getElementById('form-post');
const feed = document.getElementById('feed');

// Evento para adicionar uma nova postagem
formPost.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evita que a página recarregue

        // Pega os valores digitados
            const autor = document.getElementById('autor').value.trim();
                const conteudo = document.getElementById('conteudo').value.trim();

                    if (autor === '' || conteudo === '') return;

                        // Pega a hora atual formatada
                            const agora = new Date();
                                const hora = agora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                                    // Cria o elemento HTML da nova postagem
                                        const novoPost = document.createElement('article');
                                            novoPost.classList.add('post');

                                                novoPost.innerHTML = `
                                                        <div class="post-cabecalho">
                                                                    <strong>${autor}</strong>
                                                                                <span class="data">Hoje às ${hora}</span>
                                                                                        </div>
                                                                                                <p class="post-texto">${conteudo}</p>
                                                                                                        <div class="post-acoes">
                                                                                                                    <button class="btn-curtir" onclick="curtirPost(this)">Curtir (<span>0</span>)</button>
                                                                                                                            </div>
                                                                                                                                `;

                                                                                                                                    // Adiciona a nova postagem no topo do feed
                                                                                                                                        feed.prepend(novoPost);

                                                                                                                                            // Limpa os campos do formulário
                                                                                                                                                formPost.reset();
                                                                                                                                                });

                                                                                                                                                // Função para curtir ou descurtir um post
                                                                                                                                                function curtirPost(botao) {
                                                                                                                                                    const spanContador = botao.querySelector('span');
                                                                                                                                                        let curtidas = parseInt(spanContador.textContent);

                                                                                                                                                            if (botao.classList.contains('curtido')) {
                                                                                                                                                                    curtidas--;
                                                                                                                                                                            botao.classList.remove('curtido');
                                                                                                                                                                                } else {
                                                                                                                                                                                        curtidas++;
                                                                                                                                                                                                botao.classList.add('curtido');
                                                                                                                                                                                                    }

                                                                                                                                                                                                        spanContador.textContent = curtidas;
                                                                                                                                                                                                        }
                                                                                                                                                                                                        