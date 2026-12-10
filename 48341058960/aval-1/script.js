const botoes = document.querySelectorAll(".filtros button");
const cards = document.querySelectorAll(".card");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
      botoes.forEach((b) => b.classList.remove("ativo"));
          botao.classList.add("ativo");

              const filtro = botao.dataset.filtro;

                  cards.forEach((card) => {
                        const corresponde = filtro === "todos" || card.dataset.categoria === filtro;
                              card.style.display = corresponde ? "block" : "none";
                                  });
                                    });
                                    });