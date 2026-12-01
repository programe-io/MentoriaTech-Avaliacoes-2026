const formPostagem = document.getElementById('form-postagem');
const textoPostagem = document.getElementById('texto-postagem');
const listaPostagens = document.getElementById('lista-postagens');

// Criar nova publicação
formPostagem.addEventListener('submit', function(evento) {
    evento.preventDefault();

        const conteudo = textoPostagem.value.trim();
            if (conteudo === '') return;

                const novaPostagem = document.createElement('article');
                    novaPostagem.classList.add('postagem');

                        novaPostagem.innerHTML = `
                                <header class="post-cabecalho">
                                            <div class="avatar">VC</div>
                                                        <div class="info-usuario">
                                                                        <h3>Você</h3>
                                                                                        <span class="tempo">Agora mesmo</span>
                                                                                                    </div>
                                                                                                            </header>
                                                                                                                    <div class="post-conteudo">
                                                                                                                                <p>${conteudo}</p>
                                                                                                                                        </div>
                                                                                                                                                <footer class="post-rodape">
                                                                                                                                                            <button class="btn-curtir" onclick="curtirPost(this)">Curtir (<span>0</span>)</button>
                                                                                                                                                                    </footer>
                                                                                                                                                                        `;

                                                                                                                                                                            // Adiciona a nova postagem no início do feed
                                                                                                                                                                                listaPostagens.prepend(novaPostagem);

                                                                                                                                                                                    // Limpa o campo de texto
                                                                                                                                                                                        textoPostagem.value = '';
                                                                                                                                                                                        });

                                                                                                                                                                                        // Função para curtir/descurtir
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
                                                                                                                                                                                                                                                