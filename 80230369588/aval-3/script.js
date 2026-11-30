const menu = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
  nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
          });
          });


          const cards = document.querySelectorAll(".card");
          const search = document.getElementById("search");
          const filters = document.querySelectorAll(".filter");
          const noResults = document.getElementById("no-results");

          let currentFilter = "all";


          function filterCards(){

            const value = search.value.toLowerCase();
              let visible = 0;

                cards.forEach(card => {

                    const name = card.dataset.name;
                        const type = card.dataset.type;

                            const matchesName = name.includes(value);
                                const matchesType =
                                      currentFilter === "all" || type === currentFilter;

                                          if(matchesName && matchesType){
                                                card.style.display = "";
                                                      visible++;
                                                          }else{
                                                                card.style.display = "none";
                                                                    }

                                                                      });

                                                                        noResults.style.display =
                                                                            visible === 0 ? "block" : "none";
                                                                            }


                                                                            search.addEventListener("input", filterCards);

                                                                            filters.forEach(button => {

                                                                              button.addEventListener("click", () => {

                                                                                  filters.forEach(btn => btn.classList.remove("active"));

                                                                                      button.classList.add("active");

                                                                                          currentFilter = button.dataset.filter;

                                                                                              filterCards();

                                                                                                });

                                                                                                });


                                                                                                const count = document.getElementById("hero-count");

                                                                                                let total = 0;

                                                                                                cards.forEach(card => {
                                                                                                  if(card.dataset.type === "hero"){
                                                                                                      total++;
                                                                                                        }
                                                                                                        });

                                                                                                        count.textContent = total;


                                                                                                        const modal = document.getElementById("modal");
                                                                                                        const modalTitle = document.getElementById("modal-title");
                                                                                                        const modalText = document.getElementById("modal-text");
                                                                                                        const close = document.getElementById("close");

                                                                                                        document.querySelectorAll(".more").forEach(button => {

                                                                                                          button.addEventListener("click", () => {

                                                                                                              modalTitle.textContent = button.dataset.title;
                                                                                                                  modalText.textContent = button.dataset.info;

                                                                                                                      modal.classList.add("active");

                                                                                                                        });

                                                                                                                        });


                                                                                                                        close.addEventListener("click", () => {
                                                                                                                          modal.classList.remove("active");
                                                                                                                          });


                                                                                                                          modal.addEventListener("click", event => {

                                                                                                                            if(event.target === modal){
                                                                                                                                modal.classList.remove("active");
                                                                                                                                  }

                                                                                                                                  });


                                                                                                                                  document.addEventListener("keydown", event => {

                                                                                                                                    if(event.key === "Escape"){
                                                                                                                                        modal.classList.remove("active");
                                                                                                                                          }

                                                                                                                                          });


                                                                                                                                          const phaseInfo = {
                                                                                                                                            1: [
                                                                                                                                                "Fase 1",
                                                                                                                                                    "A fase que apresentou personagens fundamentais e levou à formação dos Vingadores."
                                                                                                                                                      ],
                                                                                                                                                        2: [
                                                                                                                                                            "Fase 2",
                                                                                                                                                                "O UCM começa a expandir seus personagens, conflitos e ameaças."
                                                                                                                                                                  ],
                                                                                                                                                                    3: [
                                                                                                                                                                        "Fase 3",
                                                                                                                                                                            "Uma grande conclusão envolvendo os Vingadores, Thanos e as Joias do Infinito."
                                                                                                                                                                              ],
                                                                                                                                                                                4: [
                                                                                                                                                                                    "Fase 4+",
                                                                                                                                                                                        "Novas histórias, personagens, realidades e conceitos ligados ao multiverso."
                                                                                                                                                                                          ]
                                                                                                                                                                                          };


                                                                                                                                                                                          document.querySelectorAll(".phase").forEach(button => {

                                                                                                                                                                                            button.addEventListener("click", () => {

                                                                                                                                                                                                document.querySelectorAll(".phase")
                                                                                                                                                                                                      .forEach(btn => btn.classList.remove("active"));

                                                                                                                                                                                                          button.classList.add("active");

                                                                                                                                                                                                              const data = phaseInfo[button.dataset.phase];

                                                                                                                                                                                                                  document.querySelector("#phase-info h3").textContent = data[0];
                                                                                                                                                                                                                      document.querySelector("#phase-info p").textContent = data[1];

                                                                                                                                                                                                                        });

                                                                                                                                                                                                                        });