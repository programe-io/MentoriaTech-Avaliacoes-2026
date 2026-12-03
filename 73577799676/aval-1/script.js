// Aguarda o carregamento completo do HTML antes de executar o código
document.addEventListener('DOMContentLoaded', () => {
  // 1. Atualiza o ano automaticamente no rodapé
    const rodape = document.querySelector('footer p');
      if (rodape) {
          const anoAtual = new Date().getFullYear();
              rodape.innerHTML = `&copy; ${anoAtual} Meu Primeiro Projeto. Feito com HTML, CSS e JS.`;
                }

                  // 2. Rolagem suave ao clicar nos links do menu de navegação
                    const linksMenu = document.querySelectorAll('nav a[href^="#"]');
                      linksMenu.forEach((link) => {
                          link.addEventListener('click', (evento) => {
                                evento.preventDefault();
                                      const idDestino = link.getAttribute('href');
                                            const secaoDestino = document.querySelector(idDestino);

                                                  if (secaoDestino) {
                                                          secaoDestino.scrollIntoView({ behavior: 'smooth' });
                                                                }
                                                                    });
                                                                      });

                                                                        // 3. Intercepta o envio do formulário e exibe feedback na tela
                                                                          const formulario = document.querySelector('#contato form');
                                                                            if (formulario) {
                                                                                // Cria um parágrafo para exibir a mensagem de resposta
                                                                                    const mensagemStatus = document.createElement('p');
                                                                                        mensagemStatus.style.marginTop = '1rem';
                                                                                            mensagemStatus.style.fontWeight = 'bold';
                                                                                                formulario.appendChild(mensagemStatus);

                                                                                                    formulario.addEventListener('submit', (evento) => {
                                                                                                          evento.preventDefault(); // Evita que a página recarregue

                                                                                                                const nome = document.querySelector('#nome').value.trim();
                                                                                                                      const email = document.querySelector('#email').value.trim();
                                                                                                                            const mensagem = document.querySelector('#mensagem').value.trim();

                                                                                                                                  // Validação simples extra
                                                                                                                                        if (!nome || !email || !mensagem) {
                                                                                                                                                mensagemStatus.textContent = 'Por favor, preencha todos os campos.';
                                                                                                                                                        mensagemStatus.style.color = '#dc2626';
                                                                                                                                                                return;
                                                                                                                                                                      }

                                                                                                                                                                            // Exibe confirmação personalizada e limpa os campos
                                                                                                                                                                                  mensagemStatus.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
                                                                                                                                                                                        mensagemStatus.style.color = '#16a34a';
                                                                                                                                                                                              formulario.reset();

                                                                                                                                                                                                    // Remove a mensagem após 5 segundos
                                                                                                                                                                                                          setTimeout(() => {
                                                                                                                                                                                                                  mensagemStatus.textContent = '';
                                                                                                                                                                                                                        }, 5000);
                                                                                                                                                                                                                            });
                                                                                                                                                                                                                              }
                                                                                                                                                                                                                              });
                                                                                                                                                                                                                              