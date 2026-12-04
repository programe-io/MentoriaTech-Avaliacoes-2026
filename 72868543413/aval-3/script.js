// Aguarda o carregamento completo do HTML antes de executar o script
document.addEventListener('DOMContentLoaded', () => {
  
    // 1. ROLAGEM SUAVE NO BOTÃO DO HERO
      const btnHero = document.querySelector('.hero .btn-cta');
        const secaoInscricao = document.getElementById('inscricao');

          if (btnHero && secaoInscricao) {
              btnHero.addEventListener('click', (evento) => {
                    evento.preventDefault(); // Evita o salto brusco padrão da âncora
                          secaoInscricao.scrollIntoView({ behavior: 'smooth' });
                                
                                      // Foca automaticamente no primeiro campo do formulário após rolar
                                            setTimeout(() => {
                                                    document.getElementById('nome').focus();
                                                          }, 600);
                                                              });
                                                                }

                                                                  // 2. VALIDAÇÃO E ENVIO DO FORMULÁRIO DE INSCRIÇÃO
                                                                    const form = document.getElementById('form-inscricao');
                                                                      const mensagemFeedback = document.getElementById('mensagem-feedback');

                                                                        if (form) {
                                                                            form.addEventListener('submit', (evento) => {
                                                                                  evento.preventDefault(); // Impede o recarregamento da página

                                                                                        const nome = document.getElementById('nome').value.trim();
                                                                                              const email = document.getElementById('email').value.trim();

                                                                                                    // Validação simples de nome completo (pelo menos 3 letras)
                                                                                                          if (nome.length < 3) {
                                                                                                                  exibirMensagem('Por favor, digite seu nome completo.', 'erro');
                                                                                                                          return;
                                                                                                                                }

                                                                                                                                      // Simula o envio dos dados com feedback visual no botão
                                                                                                                                            const botaoSubmit = form.querySelector('button[type="submit"]');
                                                                                                                                                  const textoOriginal = botaoSubmit.textContent;
                                                                                                                                                        botaoSubmit.textContent = 'Processando...';
                                                                                                                                                              botaoSubmit.disabled = true;

                                                                                                                                                                    setTimeout(() => {
                                                                                                                                                                            exibirMensagem(
                                                                                                                                                                                      `Parabéns, ${nome}! Enviamos o link de acesso para ${email}.`,
                                                                                                                                                                                                'sucesso'
                                                                                                                                                                                                        );
                                                                                                                                                                                                                form.reset(); // Limpa os campos
                                                                                                                                                                                                                        botaoSubmit.textContent = textoOriginal;
                                                                                                                                                                                                                                botaoSubmit.disabled = false;
                                                                                                                                                                                                                                      }, 800);
                                                                                                                                                                                                                                          });
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                              // Função auxiliar para mostrar mensagens de erro ou sucesso
                                                                                                                                                                                                                                                function exibirMensagem(texto, tipo) {
                                                                                                                                                                                                                                                    mensagemFeedback.textContent = texto;
                                                                                                                                                                                                                                                        mensagemFeedback.className = `feedback ${tipo}`;
                                                                                                                                                                                                                                                            mensagemFeedback.style.display = 'block';
                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                // 3. CONTADOR REGRESSIVO DE OFERTA (15 MINUTOS)
                                                                                                                                                                                                                                                                  const displayContador = document.getElementById('contador');
                                                                                                                                                                                                                                                                    let tempoRestante = 15 * 60; // 15 minutos em segundos

                                                                                                                                                                                                                                                                      if (displayContador) {
                                                                                                                                                                                                                                                                          const intervalo = setInterval(() => {
                                                                                                                                                                                                                                                                                const minutos = Math.floor(tempoRestante / 60);
                                                                                                                                                                                                                                                                                      const segundos = tempoRestante % 60;

                                                                                                                                                                                                                                                                                            // Formata para sempre ter 2 dígitos (ex: 09:05)
                                                                                                                                                                                                                                                                                                  const minFormatado = String(minutos).padStart(2, '0');
                                                                                                                                                                                                                                                                                                        const segFormatado = String(segundos).padStart(2, '0');

                                                                                                                                                                                                                                                                                                              displayContador.textContent = `${minFormatado}:${segFormatado}`;

                                                                                                                                                                                                                                                                                                                    if (tempoRestante <= 0) {
                                                                                                                                                                                                                                                                                                                            clearInterval(intervalo);
                                                                                                                                                                                                                                                                                                                                    displayContador.textContent = '00:00';
                                                                                                                                                                                                                                                                                                                                          } else {
                                                                                                                                                                                                                                                                                                                                                  tempoRestante--;
                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                            }, 1000);
                                                                                                                                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                                                                                                                                              });
                                                                                                                                                                                                                                                                                                                                                              