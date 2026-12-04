
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Abrir e fechar o menu de navegação
menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(opened));
      menuToggle.textContent = opened ? "×" : "☰";
      });

      // Fechar o menu ao selecionar uma seção
      mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                    menuToggle.textContent = "☰";
                      });
                      });

                      // Pesquisa de músicas
                      const search = document.getElementById("musicSearch");
                      const cards = [...document.querySelectorAll(".music-card")];

                      search.addEventListener("input", () => {
                        const term = search.value.trim().toLocaleLowerCase("pt-BR");

                          cards.forEach(card => {
                              const text = (
                                    card.innerText + " " + (card.dataset.search || "")
                                        ).toLocaleLowerCase("pt-BR");

                                            card.hidden = !text.includes(term);
                                              });
                                              });
                                              