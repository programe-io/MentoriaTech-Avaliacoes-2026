// Controle do menu responsivo em dispositivos móveis
const menuBtn = document.getElementById('menu-btn');
const menuNav = document.getElementById('menu-nav');

if (menuBtn && menuNav) {
  menuBtn.addEventListener('click', () => {
      menuNav.classList.toggle('ativo');
        });

          // Fecha o menu ao clicar em um link no celular
            const links = menuNav.querySelectorAll('a');
              links.forEach((link) => {
                  link.addEventListener('click', () => {
                        menuNav.classList.remove('ativo');
                            });
                              });
                              }

                              // Exibe em tempo real a largura e o tipo de tela (útil para testes de responsividade)
                              const statusTela = document.getElementById('status-tela');

                              function atualizarStatusTela() {
                                if (!statusTela) return;
                                  const largura = window.innerWidth;
                                    let tipo = 'Smartphone (Mobile)';

                                      if (largura >= 1024) {
                                          tipo = 'Computador (Desktop)';
                                            } else if (largura >= 768) {
                                                tipo = 'Tablet';
                                                  }

                                                    statusTela.textContent = `Visualização atual: ${largura}px — Modo: ${tipo}`;
                                                    }

                                                    window.addEventListener('resize', atualizarStatusTela);
                                                    window.addEventListener('load', atualizarStatusTela);
                                                    