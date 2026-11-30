
const modeToggle = document.getElementById("modeToggle");
const normalPunchBtn = document.getElementById("normalPunchBtn");
const seriousPunchBtn = document.getElementById("seriousPunchBtn");
const resetTargetBtn = document.getElementById("resetTargetBtn");

const targetBox = document.getElementById("targetBox");
const targetLabel = document.getElementById("targetLabel");
const hpFill = document.getElementById("hpFill");
const hpText = document.getElementById("hpText");
const combatLog = document.getElementById("combatLog");
const moodText = document.getElementById("moodText");
const punchCounter = document.getElementById("punchCounter");

const targets = [
  "ALVO: ROBÔ DE TREINO",
    "ALVO: ASTEROIDE EM ROTA DE COLISÃO",
      "ALVO: MONSTRO NÍVEL DRAGÃO",
        "ALVO: SACO DE AREIA REFORÇADO"
        ];

        let targetIndex = 0;
        let hp = 100;
        let totalPunches = 0;

        function updateHpUI() {
          const clampedHp = Math.max(0, hp);
            hpFill.style.width = `${clampedHp}%`;
              hpText.textContent = `HP: ${clampedHp}%`;

                if (clampedHp > 50) {
                    hpFill.style.backgroundColor = "#22c55e";
                      } else if (clampedHp > 20) {
                          hpFill.style.backgroundColor = "#eab308";
                            } else {
                                hpFill.style.backgroundColor = "#ef4444";
                                  }
                                  }

                                  function triggerShake() {
                                    targetBox.classList.remove("shake");
                                      void targetBox.offsetWidth; // Reinicia animação
                                        targetBox.classList.add("shake");
                                          setTimeout(() => targetBox.classList.remove("shake"), 160);
                                          }

                                          function registerPunch(type) {
                                            totalPunches += 1;
                                              punchCounter.textContent = String(totalPunches);
                                                triggerShake();

                                                  if (type === "serious") {
                                                      hp = 0;
                                                          updateHpUI();
                                                              combatLog.textContent = "Soco Sério! A onda de choque partiu o céu e pulverizou o alvo em 0,001s.";
                                                                  moodText.textContent = "Expressão séria — acabou rápido demais.";
                                                                      return;
                                                                        }

                                                                          // No cânone, um soco normal já costuma resolver — aqui deixamos opcionalmente em 1 ou 2 golpes
                                                                            hp = hp > 50 ? 25 : 0;
                                                                              updateHpUI();

                                                                                if (hp === 0) {
                                                                                    combatLog.textContent = "Mais um soco normal e o alvo já era. 'Ah, esqueci o gás ligado.'";
                                                                                        moodText.textContent = "Entediado — bora pegar a promoção do mercado.";
                                                                                          } else {
                                                                                              combatLog.textContent = "Soco Normal conectado! O alvo mal aguentou a pressão do ar.";
                                                                                                  moodText.textContent = "Meio interessado... só meio.";
                                                                                                    }
                                                                                                    }

                                                                                                    function resetTarget() {
                                                                                                      targetIndex = (targetIndex + 1) % targets.length;
                                                                                                        hp = 100;
                                                                                                          targetLabel.textContent = targets[targetIndex];
                                                                                                            updateHpUI();
                                                                                                              combatLog.textContent = `Novo alvo posicionado: ${targets[targetIndex].replace("ALVO: ", "")}.`;
                                                                                                              }

                                                                                                              modeToggle.addEventListener("click", () => {
                                                                                                                const isSerious = document.body.classList.toggle("serious-mode");
                                                                                                                  modeToggle.textContent = isSerious ? "Voltar ao Modo Normal" : "Ativar Serious Mode";
                                                                                                                    moodText.textContent = isSerious
                                                                                                                        ? "Serious Mode ativo — olhares frios e zero paciência."
                                                                                                                            : "Entediado — sobrou dinheiro da semana?";
                                                                                                                            });

                                                                                                                            normalPunchBtn.addEventListener("click", () => registerPunch("normal"));
                                                                                                                            seriousPunchBtn.addEventListener("click", () => registerPunch("serious"));
                                                                                                                            resetTargetBtn.addEventListener("click", resetTarget);

                                                                                                                            updateHpUI();
