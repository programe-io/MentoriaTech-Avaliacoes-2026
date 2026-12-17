// Interações básicas para os botões do Mini Feed
document.addEventListener('DOMContentLoaded', () => {
  const botaoPublicar = document.querySelector('.new-post button');
    const botoesAcao = document.querySelectorAll('.post-actions button');

      if (botaoPublicar) {
          botaoPublicar.addEventListener('click', () => {
                alert('Área de nova publicação pronta para ser enviada!');
                    });
                      }

                        botoesAcao.forEach((botao) => {
                            botao.addEventListener('click', () => {
                                  const acao = botao.textContent.trim();
                                        if (acao === 'Curtir') {
                                                botao.classList.toggle('curtido');
                                                        botao.textContent = botao.classList.contains('curtido')
                                                                  ? 'Curtido'
                                                                            : 'Curtir';
                                                                                  } else if (acao === 'Comentar') {
                                                                                          alert('Comentário selecionado na publicação.');
                                                                                                }
                                                                                                    });
                                                                                                      });
                                                                                                      });
                                                                                                      