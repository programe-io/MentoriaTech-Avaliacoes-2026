// Função para expandir ou recolher o texto completo do post
function lerMais(evento, botao) {
    evento.preventDefault();
        
            const post = botao.parentElement;
                const textoExtra = post.querySelector('.texto-extra');
                    
                        if (textoExtra.classList.contains('oculto')) {
                                textoExtra.classList.remove('oculto');
                                        botao.textContent = 'Ler menos';
                                            } else {
                                                    textoExtra.classList.add('oculto');
                                                            botao.textContent = 'Ler mais';
                                                                }
                                                                }

                                                                // Função para filtrar posts por categoria na barra lateral
                                                                function filtrarPosts(categoria) {
                                                                    const posts = document.querySelectorAll('.post');
                                                                        
                                                                            posts.forEach(post => {
                                                                                    const categoriaPost = post.getAttribute('data-categoria');
                                                                                            
                                                                                                    if (categoria === 'todos' || categoriaPost === categoria) {
                                                                                                                post.style.display = 'block';
                                                                                                                        } else {
                                                                                                                                    post.style.display = 'none';
                                                                                                                                            }
                                                                                                                                                });
                                                                                                                                                }

                                                                                                                                                