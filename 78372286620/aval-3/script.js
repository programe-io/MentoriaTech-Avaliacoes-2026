
// Animação de entrada dos elementos

const elementos = document.querySelectorAll(
  '.card, .lista div, .sobre'
  );

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
              entrada.target.classList.add('aparecer');
                  }
                    });
                    }, {
                      threshold: 0.15
                      });

                      elementos.forEach((elemento) => {
                        observador.observe(elemento);
                        });

                        // Mensagem ao clicar nos personagens

                        document.querySelectorAll('.card').forEach((card) => {
                          card.addEventListener('click', () => {
                              const nome = card.querySelector('h3').textContent;
                                  alert('Você selecionou: ' + nome);
                                    });
                                    });

                                    // Efeito de navegação

                                    document.querySelectorAll('nav a').forEach((link) => {
                                      link.addEventListener('click', () => {
                                          console.log('Navegando pelo universo Demon Slayer!');
                                            });
                                            });

                                            console.log('Site Demon Slayer carregado!');
                                            