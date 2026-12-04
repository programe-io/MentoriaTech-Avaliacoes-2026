document.addEventListener('DOMContentLoaded', () => {
      // 1. Rolagem suave para links internos do menu
        const linksInternos = document.querySelectorAll('nav a[href^="#"]');

          linksInternos.forEach(link => {
              link.addEventListener('click', (evento) => {
                    evento.preventDefault();
                          const idAlvo = link.getAttribute('href');
                                const secao = document.querySelector(idAlvo);

                                      if (secao) {
                                              secao.scrollIntoView({ behavior: 'smooth' });
                                                    }
                                                        });
                                                          });

                                                            // 2. Alternar entre Modo Escuro e Modo Claro
                                                              const btnTema = document.createElement('button');
                                                                btnTema.textContent = '☀️ Tema Claro';
                                                                  btnTema.className = 'btn';
                                                                    btnTema.style.padding = '0.4rem 0.9rem';
                                                                      btnTema.style.fontSize = '0.85rem';
                                                                        btnTema.style.cursor = 'pointer';

                                                                          const header = document.querySelector('header');
                                                                            if (header) {
                                                                                header.appendChild(btnTema);
                                                                                  }

                                                                                    let temaClaro = false;

                                                                                      btnTema.addEventListener('click', () => {
                                                                                          temaClaro = !temaClaro;
                                                                                              const root = document.documentElement;

                                                                                                  if (temaClaro) {
                                                                                                        root.style.setProperty('--bg', '#f8fafc');
                                                                                                              root.style.setProperty('--surface', '#ffffff');
                                                                                                                    root.style.setProperty('--text', '#0f172a');
                                                                                                                          root.style.setProperty('--muted', '#475569');
                                                                                                                                btnTema.textContent = '🌙 Tema Escuro';
                                                                                                                                    } else {
                                                                                                                                          root.style.setProperty('--bg', '#0f172a');
                                                                                                                                                root.style.setProperty('--surface', '#1e293b');
                                                                                                                                                      root.style.setProperty('--text', '#f8fafc');
                                                                                                                                                            root.style.setProperty('--muted', '#94a3b8');
                                                                                                                                                                  btnTema.textContent = '☀️ Tema Claro';
                                                                                                                                                                      }
                                                                                                                                                                        });

                                                                                                                                                                          // 3. Feedback de clique nos cartões e botão principal
                                                                                                                                                                            const btnPrincipal = document.querySelector('.hero .btn');
                                                                                                                                                                              if (btnPrincipal) {
                                                                                                                                                                                  btnPrincipal.addEventListener('click', (evento) => {
                                                                                                                                                                                        evento.preventDefault();
                                                                                                                                                                                              alert('Bem-vindo ao projeto! Ação iniciada com sucesso.');
                                                                                                                                                                                                  });
                                                                                                                                                                                                    }

                                                                                                                                                                                                      const cards = document.querySelectorAll('.card');
                                                                                                                                                                                                        cards.forEach(card => {
                                                                                                                                                                                                            card.style.cursor = 'pointer';
                                                                                                                                                                                                                card.addEventListener('click', () => {
                                                                                                                                                                                                                      const titulo = card.querySelector('h2')?.textContent || 'Item';
                                                                                                                                                                                                                            console.log(`Cartão selecionado: ${titulo}`);
                                                                                                                                                                                                                                  card.style.borderColor = 'var(--accent)';
                                                                                                                                                                                                                                      });
                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                        
})