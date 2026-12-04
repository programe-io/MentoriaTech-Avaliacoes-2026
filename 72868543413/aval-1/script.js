document.addEventListener('DOMContentLoaded', () => {
      // 1. Rolagem suave para os links internos do menu e botões
        const linksInternos = document.querySelectorAll('a[href^="#"]');

          linksInternos.forEach((link) => {
              link.addEventListener('click', (evento) => {
                    const destinoId = link.getAttribute('href');
                          const secaoDestino = document.querySelector(destinoId);

                                if (secaoDestino) {
                                        evento.preventDefault();
                                                secaoDestino.scrollIntoView({ behavior: 'smooth' });
                                                      }
                                                          });
                                                            });

                                                              // 2. Validação e envio simulado do formulário de contato
                                                                const formulario = document.querySelector('.contato form');

                                                                  if (formulario) {
                                                                      // Cria uma caixa de aviso logo abaixo do botão de enviar
                                                                          const aviso = document.createElement('p');
                                                                              aviso.style.marginTop = '1rem';
                                                                                  aviso.style.fontWeight = 'bold';
                                                                                      aviso.setAttribute('aria-live', 'polite');
                                                                                          formulario.appendChild(aviso);

                                                                                              formulario.addEventListener('submit', (evento) => {
                                                                                                    evento.preventDefault();

                                                                                                          const nome = document.getElementById('nome').value.trim();
                                                                                                                const email = document.getElementById('email').value.trim();
                                                                                                                      const mensagem = document.getElementById('mensagem').value.trim();

                                                                                                                            if (!nome || !email || !mensagem) {
                                                                                                                                    aviso.textContent = 'Por favor, preencha todos os campos antes de enviar.';
                                                                                                                                            aviso.style.color = '#dc2626';
                                                                                                                                                    return;
                                                                                                                                                          }

                                                                                                                                                                // Exibe confirmação personalizada e limpa os campos
                                                                                                                                                                      aviso.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
                                                                                                                                                                            aviso.style.color = '#16a34a';
                                                                                                                                                                                  formulario.reset();

                                                                                                                                                                                        // Remove a mensagem de sucesso após 5 segundos
                                                                                                                                                                                              setTimeout(() => {
                                                                                                                                                                                                      aviso.textContent = '';
                                                                                                                                                                                                            }, 5000);
                                                                                                                                                                                                                });
                                                                                                                                                                                                                  }

                                                                                                                                                                                                                    // 3. Atualiza o ano do rodapé automaticamente
                                                                                                                                                                                                                      const paragrafoRodape = document.querySelector('footer p');
                                                                                                                                                                                                                        if (paragrafoRodape) {
                                                                                                                                                                                                                            const anoAtual = new Date().getFullYear();
                                                                                                                                                                                                                                paragrafoRodape.innerHTML = `&copy; ${anoAtual} Estúdio Criativo. Todos os direitos reservados.`;
                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                  });
                                                                                                                                                                                                                                  
})