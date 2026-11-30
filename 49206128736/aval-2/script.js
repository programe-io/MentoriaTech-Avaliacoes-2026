
// Navegação mobile
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      });

      nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
                menuToggle.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                      });
                      });

                      // Cabeçalho e botão voltar ao topo
                      const header = document.querySelector('.site-header');
                      const backTop = document.querySelector('#back-top');

                      function updateScrollUI() {
                        header.classList.toggle('scrolled', window.scrollY > 40);
                          backTop.classList.toggle('visible', window.scrollY > 500);
                          }

                          window.addEventListener('scroll', updateScrollUI, {
                            passive: true
                            });

                            updateScrollUI();

                            backTop.addEventListener('click', () => {
                              window.scrollTo({
                                  top: 0,
                                      behavior: 'smooth'
                                        });
                                        });

                                        // Animações ao rolar a página
                                        const revealObserver = new IntersectionObserver(entries => {
                                          entries.forEach(entry => {
                                              if (entry.isIntersecting) {
                                                    entry.target.classList.add('visible');
                                                          revealObserver.unobserve(entry.target);
                                                              }
                                                                });
                                                                }, {
                                                                  threshold: 0.12
                                                                  });

                                                                  document.querySelectorAll('.reveal').forEach(el => {
                                                                    revealObserver.observe(el);
                                                                    });

                                                                    // Partículas luminosas no fundo
                                                                    const emberContainer = document.querySelector('.embers');

                                                                    for (let i = 0; i < 34; i++) {
                                                                      const ember = document.createElement('span');

                                                                        ember.className = 'ember';
                                                                          ember.style.left = `${Math.random() * 100}%`;
                                                                            ember.style.top = `${55 + Math.random() * 60}%`;
                                                                              ember.style.animationDuration = `${7 + Math.random() * 10}s`;
                                                                                ember.style.animationDelay = `${Math.random() * 12}s`;
                                                                                  ember.style.opacity = `${0.25 + Math.random() * 0.65}`;

                                                                                    emberContainer.appendChild(ember);
                                                                                    }

                                                                                    // Galeria com imagens ampliadas
                                                                                    const lightbox = document.querySelector('#lightbox');
                                                                                    const lightboxImage = lightbox.querySelector('img');

                                                                                    function closeLightbox() {
                                                                                      lightbox.classList.remove('open');
                                                                                        lightbox.setAttribute('aria-hidden', 'true');
                                                                                          document.body.style.overflow = '';
                                                                                          }

                                                                                          document.querySelectorAll('.gallery-item').forEach(item => {
                                                                                            item.addEventListener('click', () => {
                                                                                                lightboxImage.src = item.dataset.full;
                                                                                                    lightboxImage.alt = item.querySelector('img').alt;

                                                                                                        lightbox.classList.add('open');
                                                                                                            lightbox.setAttribute('aria-hidden', 'false');

                                                                                                                document.body.style.overflow = 'hidden';
                                                                                                                  });
                                                                                                                  });

                                                                                                                  lightbox.querySelector('.lightbox-close')
                                                                                                                    .addEventListener('click', closeLightbox);

                                                                                                                    lightbox.addEventListener('click', event => {
                                                                                                                      if (event.target === lightbox) {
                                                                                                                          closeLightbox();
                                                                                                                            }
                                                                                                                            });

                                                                                                                            document.addEventListener('keydown', event => {
                                                                                                                              if (event.key === 'Escape') {
                                                                                                                                  closeLightbox();
                                                                                                                                    }
                                                                                                                                    });

                                                                                                                                    // Paisagem sonora ambiente
                                                                                                                                    // Som original gerado pelo navegador
                                                                                                                                    let audioContext = null;
                                                                                                                                    let oscillators = [];
                                                                                                                                    let gainNodes = [];
                                                                                                                                    let soundOn = false;

                                                                                                                                    const soundButton = document.querySelector('#sound-toggle');
                                                                                                                                    const soundLabel = document.querySelector('.sound-label');
                                                                                                                                    const soundStatus = document.querySelector('#sound-status');
                                                                                                                                    const soundSection = document.querySelector('.sound-section');

                                                                                                                                    function startAmbientSound() {
                                                                                                                                      const AudioContextClass =
                                                                                                                                          window.AudioContext || window.webkitAudioContext;

                                                                                                                                            if (!AudioContextClass) {
                                                                                                                                                soundStatus.textContent =
                                                                                                                                                      'ÁUDIO NÃO SUPORTADO NESTE NAVEGADOR';
                                                                                                                                                          return;
                                                                                                                                                            }

                                                                                                                                                              audioContext = new AudioContextClass();

                                                                                                                                                                const master = audioContext.createGain();
                                                                                                                                                                  master.gain.value = 0.035;
                                                                                                                                                                    master.connect(audioContext.destination);

                                                                                                                                                                      [110, 164.81, 220, 329.63].forEach((frequency, index) => {
                                                                                                                                                                          const oscillator = audioContext.createOscillator();
                                                                                                                                                                              const gain = audioContext.createGain();

                                                                                                                                                                                  oscillator.type = index === 3 ? 'triangle' : 'sine';
                                                                                                                                                                                      oscillator.frequency.value = frequency;
                                                                                                                                                                                          gain.gain.value = index === 3 ? 0.12 : 0.22;

                                                                                                                                                                                              oscillator.connect(gain);
                                                                                                                                                                                                  gain.connect(master);

                                                                                                                                                                                                      oscillator.start();

                                                                                                                                                                                                          oscillators.push(oscillator);
                                                                                                                                                                                                              gainNodes.push(gain);
                                                                                                                                                                                                                });

                                                                                                                                                                                                                  soundOn = true;
                                                                                                                                                                                                                    soundLabel.textContent = 'PAUSAR AMBIENTE';
                                                                                                                                                                                                                      soundStatus.textContent = 'PAISAGEM SONORA ATIVA';

                                                                                                                                                                                                                        soundSection.classList.add('sound-playing');
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        function stopAmbientSound() {
                                                                                                                                                                                                                          if (audioContext) {
                                                                                                                                                                                                                              audioContext.close();
                                                                                                                                                                                                                                  audioContext = null;
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                      oscillators = [];
                                                                                                                                                                                                                                        gainNodes = [];
                                                                                                                                                                                                                                          soundOn = false;

                                                                                                                                                                                                                                            soundLabel.textContent = 'INICIAR AMBIENTE';
                                                                                                                                                                                                                                              soundStatus.textContent = 'SOM DESATIVADO';

                                                                                                                                                                                                                                                soundSection.classList.remove('sound-playing');
                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                soundButton.addEventListener('click', () => {
                                                                                                                                                                                                                                                  if (soundOn) {
                                                                                                                                                                                                                                                      stopAmbientSound();
                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                            startAmbientSound();
                                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                                              });

                                                                                                                                                                                                                                                              // Ano automático no rodapé
                                                                                                                                                                                                                                                              document.querySelector('#year').textContent =
                                                                                                                                                                                                                                                                new Date().getFullYear();
                                                                                                                                                                                                                                                                