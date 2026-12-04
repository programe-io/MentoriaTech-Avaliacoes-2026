// --- PARTE 1: RELÓGIO DIGITAL ---
const visorRelogio = document.querySelector("#relogio");
const textoData = document.querySelector("#data-atual");

function atualizarRelogio() {
  const agora = new Date();

    const horas = String(agora.getHours()).padStart(2, "0");
      const minutos = String(agora.getMinutes()).padStart(2, "0");
        const segundos = String(agora.getSeconds()).padStart(2, "0");

          visorRelogio.textContent = `${horas}:${minutos}:${segundos}`;

            const opcoesData = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
              textoData.textContent = agora.toLocaleDateString("pt-BR", opcoesData);
              }

              setInterval(atualizarRelogio, 1000);
              atualizarRelogio();

              // --- PARTE 2: CRONÔMETRO ---
              const visorCronometro = document.querySelector("#cronometro");
              const btnIniciar = document.querySelector("#btn-iniciar");
              const btnPausar = document.querySelector("#btn-pausar");
              const btnZerar = document.querySelector("#btn-zerar");

              let segundosTotais = 0;
              let intervalo = null;

              function formatarTempo(totalSegundos) {
                const hrs = String(Math.floor(totalSegundos / 3600)).padStart(2, "0");
                  const mins = String(Math.floor((totalSegundos % 3600) / 60)).padStart(2, "0");
                    const segs = String(totalSegundos % 60).padStart(2, "0");
                      return `${hrs}:${mins}:${segs}`;
                      }

                      btnIniciar.addEventListener("click", () => {
                        if (intervalo !== null) return; // Evita criar múltiplos intervalos ao mesmo tempo

                          intervalo = setInterval(() => {
                              segundosTotais++;
                                  visorCronometro.textContent = formatarTempo(segundosTotais);
                                    }, 1000);
                                    });

                                    btnPausar.addEventListener("click", () => {
                                      clearInterval(intervalo);
                                        intervalo = null;
                                        });

                                        btnZerar.addEventListener("click", () => {
                                          clearInterval(intervalo);
                                            intervalo = null;
                                              segundosTotais = 0;
                                                visorCronometro.textContent = "00:00:00";
                                                });
                                                