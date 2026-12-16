// Função para incrementar o contador de likes nos posts
function curtirPost(botao) {
  const spanContador = botao.querySelector('span');
    let likesAtual = parseInt(spanContador.textContent);

      if (!botao.classList.contains('curtido')) {
          spanContador.textContent = likesAtual + 1;
              botao.classList.add('curtido');
                  botao.style.backgroundColor = '#00b37e';
                      botao.style.color = '#000';
                        } else {
                            spanContador.textContent = likesAtual - 1;
                                botao.classList.remove('curtido');
                                    botao.style.backgroundColor = '#29292e';
                                        botao.style.color = '#fff';
                                          }
                                          }

                                          // Destacar link ativo no menu ao clicar
                                          const linksMenu = document.querySelectorAll('nav a');
                                          linksMenu.forEach(link => {
                                            link.addEventListener('click', () => {
                                                linksMenu.forEach(item => item.classList.remove('ativo'));
                                                    link.classList.add('ativo');
                                                      });
                                                      });

                                                      // Manipulação do formulário de contato
                                                      const form = document.getElementById('form-contato');
                                                      const feedback = document.getElementById('feedback-form');

                                                      form.addEventListener('submit', function(evento) {
                                                        evento.preventDefault(); // Evita recarregar a página

                                                          const nome = document.getElementById('nome').value;
                                                            feedback.textContent = `Valeu, ${nome}! Sua sugestão de jogo foi enviada.`;

                                                              form.reset();
                                                              });
                                                              