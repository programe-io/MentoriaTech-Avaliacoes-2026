// Elementos
const btnPlay = document.getElementById('btnPlay');
const progressFilled = document.getElementById('progressFilled');
const progressHandle = document.getElementById('progressHandle');
const timeTooltip = document.getElementById('timeTooltip');
const progressBar = document.querySelector('.progress-bar');
const btnVoltar = document.getElementById('btnVoltar');
const btnEnviar = document.getElementById('btnEnviar');
const btnFullscreen = document.getElementById('btnFullscreen');
const videoContainer = document.getElementById('videoContainer');

// Estado
let isPlaying = false;
let currentProgress = 65; // % inicial (simula 33:30 de \~51 min)

// Ícones SVG
const playIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
const pauseIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;

// Play / Pause
btnPlay.addEventListener('click', () => {
  isPlaying = !isPlaying;
    btnPlay.innerHTML = isPlaying ? pauseIcon : playIcon;

      if (isPlaying) {
          // Simulação de progresso
              const interval = setInterval(() => {
                    if (!isPlaying || currentProgress >= 100) {
                            clearInterval(interval);
                                    if (currentProgress >= 100) {
                                              isPlaying = false;
                                                        btnPlay.innerHTML = playIcon;
                                                                }
                                                                        return;
                                                                              }
                                                                                    currentProgress += 0.15;
                                                                                          updateProgress();
                                                                                              }, 100);
                                                                                                }
                                                                                                });

                                                                                                // Atualiza a barra de progresso
                                                                                                function updateProgress() {
                                                                                                  progressFilled.style.width = `${currentProgress}%`;
                                                                                                    progressHandle.style.left = `${currentProgress}%`;
                                                                                                      timeTooltip.style.left = `${currentProgress}%`;

                                                                                                        // Converte % para tempo (simulação: vídeo de 51:20)
                                                                                                          const totalSeconds = 51 * 60 + 20;
                                                                                                            const currentSeconds = Math.floor((currentProgress / 100) * totalSeconds);
                                                                                                              const minutes = Math.floor(currentSeconds / 60);
                                                                                                                const seconds = currentSeconds % 60;
                                                                                                                  timeTooltip.textContent = `\( {minutes}: \){seconds.toString().padStart(2, '0')}`;
                                                                                                                  }

                                                                                                                  // Clique na barra de progresso
                                                                                                                  progressBar.addEventListener('click', (e) => {
                                                                                                                    const rect = progressBar.getBoundingClientRect();
                                                                                                                      const percent = ((e.clientX - rect.left) / rect.width) * 100;
                                                                                                                        currentProgress = Math.min(Math.max(percent, 0), 100);
                                                                                                                          updateProgress();
                                                                                                                          });

                                                                                                                          // Botão Voltar
                                                                                                                          btnVoltar.addEventListener('click', () => {
                                                                                                                            alert('Voltando para o início...');
                                                                                                                              // window.location.href = '/';
                                                                                                                              });

                                                                                                                              // Botão Enviar avaliações
                                                                                                                              btnEnviar.addEventListener('click', () => {
                                                                                                                                alert('Abrindo formulário de avaliações...');
                                                                                                                                });

                                                                                                                                // Fullscreen (simulado)
                                                                                                                                btnFullscreen.addEventListener('click', () => {
                                                                                                                                  if (!document.fullscreenElement) {
                                                                                                                                      videoContainer.requestFullscreen().catch(() => {
                                                                                                                                            alert('Fullscreen não suportado neste contexto');
                                                                                                                                                });
                                                                                                                                                  } else {
                                                                                                                                                      document.exitFullscreen();
                                                                                                                                                        }
                                                                                                                                                        });

                                                                                                                                                        // Inicializa
                                                                                                                                                        updateProgress();