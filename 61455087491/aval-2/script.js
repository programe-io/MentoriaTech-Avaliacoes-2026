const postForm = document.getElementById('postForm');
const postInput = document.getElementById('postInput');
const feedContainer = document.getElementById('feedContainer');

// Evento de envio do formulário
postForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita recarregar a página

        const textoPost = postInput.value.trim();
            if (textoPost === "") return;

                criarPost(textoPost);
                    
                        // Limpa o campo de texto
                            postInput.value = "";
                            });

                            // Função para criar e adicionar o post no DOM
                            function criarPost(texto) {
                                const postCard = document.createElement('div');
                                    postCard.classList.add('post-card');

                                        const dataAtual = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                                            postCard.innerHTML = `
                                                    <p>${escapeHTML(texto)}</p>
                                                            <div class="post-footer">
                                                                        <span>Postado às ${dataAtual}</span>
                                                                                    <button class="like-btn">Curtir (<span>0</span>)</button>
                                                                                            </div>
                                                                                                `;

                                                                                                    // Lógica do botão de curtir
                                                                                                        const likeBtn = postCard.querySelector('.like-btn');
                                                                                                            const spanLikes = likeBtn.querySelector('span');
                                                                                                                let likesCount = 0;

                                                                                                                    likeBtn.addEventListener('click', () => {
                                                                                                                            likesCount++;
                                                                                                                                    spanLikes.textContent = likesCount;
                                                                                                                                        });

                                                                                                                                            // Insere o novo post no topo do feed
                                                                                                                                                feedContainer.prepend(postCard);
                                                                                                                                                }

                                                                                                                                                // Função auxiliar simples para segurança contra injeção de HTML (XSS básico)
                                                                                                                                                function escapeHTML(str) {
                                                                                                                                                    return str.replace(/[&<>'"]/g, 
                                                                                                                                                            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
                                                                                                                                                                );
                                                                                                                                                                }
                                                                                                                                                                