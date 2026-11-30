const gasBar = document.getElementById("gasBar");
const bladeBar = document.getElementById("bladeBar");
const gasValue = document.getElementById("gasValue");
const bladeValue = document.getElementById("bladeValue");
const odmLog = document.getElementById("odmLog");

const boostBtn = document.getElementById("boostBtn");
const slashBtn = document.getElementById("slashBtn");
const resupplyBtn = document.getElementById("resupplyBtn");
const expeditionAlertBtn = document.getElementById("expeditionAlertBtn");

const filterButtons = document.querySelectorAll(".filter-btn");
const memberCards = document.querySelectorAll(".member-card");

let gas = 100;
let blade = 100;
let titansDefeated = 0;

function syncMeters() {
  gas = Math.max(0, Math.min(100, gas));
    blade = Math.max(0, Math.min(100, blade));

      gasBar.style.width = `${gas}%`;
        bladeBar.style.width = `${blade}%`;
          gasValue.textContent = `${gas}%`;
            bladeValue.textContent = `${blade}%`;
            }

            boostBtn.addEventListener("click", () => {
              if (gas <= 0) {
                  odmLog.textContent = "Sem gás propulsor! Reabasteça antes de subir novamente.";
                      return;
                        }
                          gas -= 20;
                            syncMeters();
                              odmLog.textContent = "Cabos disparados e jato de gás ativado — ganhando altura entre as árvores.";
                              });

                              slashBtn.addEventListener("click", () => {
                                if (blade <= 0 || gas < 10) {
                                    odmLog.textContent = "Lâmina danificada ou gás insuficiente para um corte seguro. Reabasteça!";
                                        return;
                                          }
                                            gas -= 10;
                                              blade -= 25;
                                                titansDefeated += 1;
                                                  syncMeters();
                                                    odmLog.textContent = `Corte preciso na nuca! Alvos neutralizados na simulação: ${titansDefeated}.`;
                                                    });

                                                    resupplyBtn.addEventListener("click", () => {
                                                      gas = 100;
                                                        blade = 100;
                                                          syncMeters();
                                                            odmLog.textContent = "Cilindros de gás trocados e lâminas substituídas com sucesso.";
                                                            });

                                                            expeditionAlertBtn.addEventListener("click", () => {
                                                              odmLog.textContent = "ALERTA: Avistamento reportado na periferia — equipes de resposta em posição.";
                                                                document.getElementById("odm").scrollIntoView({ behavior: "smooth" });
                                                                });

                                                                filterButtons.forEach((btn) => {
                                                                  btn.addEventListener("click", () => {
                                                                      const selectedRole = btn.dataset.role;

                                                                          filterButtons.forEach((b) => b.classList.remove("active"));
                                                                              btn.classList.add("active");

                                                                                  memberCards.forEach((card) => {
                                                                                        const matches = selectedRole === "all" || card.dataset.role === selectedRole;
                                                                                              card.classList.toggle("hidden", !matches);
                                                                                                  });
                                                                                                    });
                                                                                                    });

                                                                                                    syncMeters();

                                                                                                    