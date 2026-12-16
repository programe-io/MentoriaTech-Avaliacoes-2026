// Destacar o link ativo no menu de navegação
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', function() {
            navLinks.forEach(item => item.classList.remove('active'));
                    this.classList.add('active');
                        });
                        });

                        // Função para curtir/descurtir postagens
                        function curtirPost(botao) {
                            const contadorSpan = botao.querySelector('.count');
                                let total = parseInt(contadorSpan.textContent);

                                    if (botao.classList.contains('curtido')) {
                                            botao.classList.remove('curtido');
                                                    contadorSpan.textContent = total - 1;
                                                        } else {
                                                                botao.classList.add('curtido');
                                                                        contadorSpan.textContent = total + 1;
                                                                            }
                                                                            }

                                                                            // Função para expandir ou recolher o texto "Ler mais"
                                                                            function alternarDetalhes(botao) {
                                                                                const card = botao.closest('.post-card');
                                                                                    const textoExtra = card.querySelector('.detalhes-extras');

                                                                                        textoExtra.classList.toggle('oculto');
                                                                                            botao.textContent = textoExtra.classList.contains('oculto') ? 'Ler mais' : 'Ler menos';
                                                                                            }

                                                                                            // Envio e exibição dinâmica de comentários na barra lateral
                                                                                            const formContato = document.getElementById('form-contato');
                                                                                            const listaComentarios = document.getElementById('lista-comentarios');

                                                                                            formContato.addEventListener('submit', function(evento) {
                                                                                                evento.preventDefault();

                                                                                                    const nome = document.getElementById('nome-usuario').value.trim();
                                                                                                        const mensagem = document.getElementById('mensagem-usuario').value.trim();

                                                                                                            if (nome && mensagem) {
                                                                                                                    const novoComentario = document.createElement('div');
                                                                                                                            novoComentario.classList.add('comentario-item');
                                                                                                                                    novoComentario.innerHTML = `<strong>${nome}:</strong> <p>${mensagem}</p>`;

                                                                                                                                            listaComentarios.prepend(novoComentario);
                                                                                                                                                    formContato.reset();
                                                                                                                                                        }
                                                                                                                                                        });
                                                                                                                                                        