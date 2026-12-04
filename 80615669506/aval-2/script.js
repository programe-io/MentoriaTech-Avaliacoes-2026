const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
          });
          });

          const readButton = document.getElementById("readButton");

          const reflectionText =
            "No contexto do Livro quinto, Marco Aurélio questiona por que resistimos a realizar aquilo que corresponde à nossa natureza humana. Para ele, amar a si mesmo também significa reconhecer nossa capacidade de pensar, agir, cooperar e contribuir para a comunidade. A passagem convida a refletir sobre nossas prioridades e sobre o modo como usamos nossas capacidades.";

            readButton.addEventListener("click", () => {
              if (!("speechSynthesis" in window)) {
                  alert("A leitura em voz alta não está disponível neste navegador.");
                      return;
                        }

                          if (window.speechSynthesis.speaking) {
                              window.speechSynthesis.cancel();
                                  readButton.textContent = "▶ Ouvir reflexão";
                                      return;
                                        }

                                          const utterance = new SpeechSynthesisUtterance(reflectionText);
                                            utterance.lang = "pt-BR";
                                              utterance.rate = 0.92;

                                                utterance.onend = () => {
                                                    readButton.textContent = "▶ Ouvir reflexão";
                                                      };

                                                        utterance.onerror = () => {
                                                            readButton.textContent = "▶ Ouvir reflexão";
                                                              };

                                                                readButton.textContent = "Ⅱ Pausar leitura";
                                                                  window.speechSynthesis.speak(utterance);
                                                                  });