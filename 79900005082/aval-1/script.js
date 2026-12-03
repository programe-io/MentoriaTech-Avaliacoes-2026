// 1. Saudação dinâmica baseada na hora atual
function exibirSaudacao() {
  const elementoMensagem = document.getElementById('mensagem-boas-vindas');
    const horaAtual = new Date().getHours();
      let saudacao = '';

        if (horaAtual < 12) {
            saudacao = 'Bom dia! Obrigado por visitar minha página.';
              } else if (horaAtual < 18) {
                  saudacao = 'Boa tarde! Obrigado por visitar minha página.';
                    } else {
                        saudacao = 'Boa noite! Obrigado por visitar minha página.';
                          }

                            elementoMensagem.textContent = saudacao;
                            }

                            // 2. Alternância entre Modo Claro e Modo Escuro
                            const botaoTema = document.getElementById('btn-tema');

                            botaoTema.addEventListener('click', () => {
                              document.body.classList.toggle('modo-escuro');

                                // Atualiza o texto do botão conforme o tema ativo
                                  if (document.body.classList.contains('modo-escuro')) {
                                      botaoTema.textContent = 'Alternar Modo Claro';
                                        } else {
                                            botaoTema.textContent = 'Alternar Modo Escuro';
                                              }
                                              });

                                              // Executa a saudação assim que a página carrega
                                              exibirSaudacao();
                                              