const hullBar = document.getElementById("hullBar");
const staminaBar = document.getElementById("staminaBar");
const hullValue = document.getElementById("hullValue");
const staminaValue = document.getElementById("staminaValue");
const milesCount = document.getElementById("milesCount");
const lootCount = document.getElementById("lootCount");
const shipLog = document.getElementById("shipLog");

const sailBtn = document.getElementById("sailBtn");
const skirmishBtn = document.getElementById("skirmishBtn");
const dockBtn = document.getElementById("dockBtn");
const weatherBtn = document.getElementById("weatherBtn");

const filterButtons = document.querySelectorAll(".filter-btn");
const pathCards = document.querySelectorAll(".path-card");

const weathers = ["Calmo", "Vento Forte", "Tempestade"];
let weatherIndex = 0;

let hull = 100;
let stamina = 100;
let miles = 0;
let loot = 0;

function syncUI() {
  hull = Math.max(0, Math.min(100, hull));
    stamina = Math.max(0, Math.min(100, stamina));

      hullBar.style.width = `${hull}%`;
        staminaBar.style.width = `${stamina}%`;
          hullValue.textContent = `${hull}%`;
            staminaValue.textContent = `${stamina}%`;
              milesCount.textContent = `${miles} nm`;
                lootCount.textContent = String(loot);
                }

                sailBtn.addEventListener("click", () => {
                  if (hull <= 0 || stamina <= 0) {
                      shipLog.textContent = "Sem condições de navegar agora. Repare o casco ou descanse a tripulação.";
                          return;
                            }

                              const currentWeather = weathers[weatherIndex];
                                const distanceGain = currentWeather === "Vento Forte" ? 25 : currentWeather === "Tempestade" ? 10 : 15;
                                  const hullCost = currentWeather === "Tempestade" ? 15 : 5;

                                    miles += distanceGain;
                                      hull -= hullCost;
                                        stamina -= 12;

                                          syncUI();
                                            shipLog.textContent = `Avançamos ${distanceGain} milhas náuticas sob clima "${currentWeather}".`;
                                            });

                                            skirmishBtn.addEventListener("click", () => {
                                              if (stamina < 20 || hull <= 10) {
                                                  shipLog.textContent = "Casco ou energia baixos demais para abrir fogo com segurança.";
                                                      return;
                                                        }

                                                          hull -= 20;
                                                            stamina -= 20;
                                                              loot += 1;

                                                                syncUI();
                                                                  shipLog.textContent = "Escaramuça vencida em alto-mar! Suprimentos e recompensa garantidos (+1).";
                                                                  });

                                                                  dockBtn.addEventListener("click", () => {
                                                                    hull = 100;
                                                                      stamina = 100;
                                                                        syncUI();
                                                                          shipLog.textContent = "Navio atracado: casco reparado e tripulação recuperada.";
                                                                          });

                                                                          weatherBtn.addEventListener("click", () => {
                                                                            weatherIndex = (weatherIndex + 1) % weathers.length;
                                                                              const current = weathers[weatherIndex];
                                                                                weatherBtn.textContent = `Clima: ${current}`;
                                                                                  shipLog.textContent = `Mudança no mar: agora o clima está "${current}".`;
                                                                                  });

                                                                                  filterButtons.forEach((btn) => {
                                                                                    btn.addEventListener("click", () => {
                                                                                        const selectedPath = btn.dataset.path;

                                                                                            filterButtons.forEach((b) => b.classList.remove("active"));
                                                                                                btn.classList.add("active");

                                                                                                    pathCards.forEach((card) => {
                                                                                                          const matches = selectedPath === "all" || card.dataset.path === selectedPath;
                                                                                                                card.classList.toggle("hidden", !matches);
                                                                                                                    });
                                                                                                                      });
                                                                                                                      });

                                                                                                                      syncUI();
                                                                                                                      