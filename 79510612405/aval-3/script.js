// Curtir / descurtir postagem pelo botão
function alternarCurtida(botao) {
    const postCard = botao.closest('.post-card');
        const qtdLikesEl = postCard.querySelector('.qtd-likes');
            let likes = parseInt(qtdLikesEl.textContent, 10);

                const curtiu = botao.classList.toggle('curtido');
                    if (curtiu) {
                            botao.textContent = '❤️';
                                    qtdLikesEl.textContent = likes + 1;
                                        } else {
                                                botao.textContent = '🤍';
                                                        qtdLikesEl.textContent = likes - 1;
                                                            }
                                                            }

                                                            // Curtir ao dar duplo clique na imagem
                                                            function curtirPorDuploClique(imagemEl) {
                                                                const postCard = imagemEl.closest('.post-card');
                                                                    const btnCurtir = postCard.querySelector('.btn-curtir');
                                                                        const qtdLikesEl = postCard.querySelector('.qtd-likes');

                                                                            if (!btnCurtir.classList.contains('curtido')) {
                                                                                    btnCurtir.classList.add('curtido');
                                                                                            btnCurtir.textContent = '❤️';
                                                                                                    qtdLikesEl.textContent = parseInt(qtdLikesEl.textContent, 10) + 1;
                                                                                                        }
                                                                                                        }

                                                                                                        // Salvar / remover postagem
                                                                                                        function alternarSalvar(botao) {
                                                                                                            const salvo = botao.classList.toggle('salvo');
                                                                                                                botao.textContent = salvo ? '📌' : '🔖';
                                                                                                                }

                                                                                                                // Expandir legenda extra ao clicar em "•••"
                                                                                                                function alternarLegenda(botao) {
                                                                                                                    const postCard = botao.closest('.post-card');
                                                                                                                        const extra = postCard.querySelector('.legenda-extra');
                                                                                                                            extra.classList.toggle('oculto');
                                                                                                                            }

                                                                                                                            // Focar no campo de comentário
                                                                                                                            function focarComentario(botao) {
                                                                                                                                const postCard = botao.closest('.post-card');
                                                                                                                                    postCard.querySelector('.form-comentario input').focus();
                                                                                                                                    }

                                                                                                                                    // Enviar comentário na postagem
                                                                                                                                    function enviarComentario(evento, form) {
                                                                                                                                        evento.preventDefault();
                                                                                                                                            const input = form.querySelector('input');
                                                                                                                                                const texto = input.value.trim();
                                                                                                                                                    if (!texto) return;

                                                                                                                                                        const postCard = form.closest('.post-card');
                                                                                                                                                            const lista = postCard.querySelector('.lista-comentarios');

                                                                                                                                                                const linha = document.createElement('div');
                                                                                                                                                                    linha.classList.add('comentario-linha');
                                                                                                                                                                        linha.innerHTML = `<strong>aluno_dev</strong> ${texto}`;

                                                                                                                                                                            lista.appendChild(linha);
                                                                                                                                                                                input.value = '';
                                                                                                                                                                                }

                                                                                                                                                                                // Seguir / deixando de seguir na barra lateral
                                                                                                                                                                                function alternarSeguir(botao) {
                                                                                                                                                                                    const seguindo = botao.classList.toggle('seguindo');
                                                                                                                                                                                        botao.textContent = seguindo ? 'Seguindo' : 'Seguir';
                                                                                                                                                                                        }

                                                                                                                                                                                        // Filtrar posts pela barra de busca
                                                                                                                                                                                        const campoBusca = document.getElementById('campo-busca');
                                                                                                                                                                                        campoBusca.addEventListener('input', () => {
                                                                                                                                                                                            const termo = campoBusca.value.toLowerCase().trim();
                                                                                                                                                                                                const posts = document.querySelectorAll('.post-card');

                                                                                                                                                                                                    posts.forEach(post => {
                                                                                                                                                                                                            const textoPost = post.textContent.toLowerCase();
                                                                                                                                                                                                                    post.style.display = textoPost.includes(termo) ? 'block' : 'none';
                                                                                                                                                                                                                        });
                                                                                                                                                                                                                        });

                                                                                                                                                                                                                        // Feedback simples ao abrir story ou compartilhar
                                                                                                                                                                                                                        function abrirStory(nome) {
                                                                                                                                                                                                                            alert(`Visualizando story de ${nome}`);
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            function compartilharPost() {
                                                                                                                                                                                                                                alert('Link da publicação copiado!');
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                