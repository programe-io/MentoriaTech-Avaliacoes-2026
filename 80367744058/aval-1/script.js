
const dinosaurInfo = {
    rex: {
            title: "🦖 Tyrannosaurus rex",
                    text: "O T. rex viveu há aproximadamente 68 a 66 milhões de anos. Era um grande predador, possuía dentes robustos, excelente olfato e braços relativamente curtos. Seu nome significa 'rei dos lagartos tiranos'."
                        },

                            triceratops: {
                                    title: "🦕 Triceratops",
                                            text: "O Triceratops viveu no final do período Cretáceo. Era herbívoro, tinha três chifres na cabeça e uma grande estrutura óssea atrás do crânio. Podia atingir cerca de 9 metros de comprimento."
                                                },

                                                    brachio: {
                                                            title: "🌿 Brachiosaurus",
                                                                    text: "O Brachiosaurus foi um dinossauro herbívoro que viveu durante o período Jurássico. Seu pescoço longo e suas patas dianteiras maiores que as traseiras ajudavam a alcançar vegetação mais alta."
                                                                        }
                                                                        };

                                                                        const modal = document.getElementById("modal");
                                                                        const modalText = document.getElementById("modalText");
                                                                        const closeModal = document.getElementById("closeModal");

                                                                        // Abrir informações dos dinossauros
                                                                        document.querySelectorAll(".read-btn").forEach(button => {
                                                                            button.addEventListener("click", () => {
                                                                                    const id = button.dataset.info;
                                                                                            const info = dinosaurInfo[id];

                                                                                                    if (info) {
                                                                                                                modalText.innerHTML = `
                                                                                                                                <h2>${info.title}</h2>
                                                                                                                                                <p>${info.text}</p>
                                                                                                                                                            `;

                                                                                                                                                                        modal.classList.add("active");
                                                                                                                                                                                }
                                                                                                                                                                                    });
                                                                                                                                                                                    });

                                                                                                                                                                                    // Fechar o modal
                                                                                                                                                                                    closeModal.addEventListener("click", () => {
                                                                                                                                                                                        modal.classList.remove("active");
                                                                                                                                                                                        });

                                                                                                                                                                                        // Fechar clicando fora da caixa
                                                                                                                                                                                        modal.addEventListener("click", (event) => {
                                                                                                                                                                                            if (event.target === modal) {
                                                                                                                                                                                                    modal.classList.remove("active");
                                                                                                                                                                                                        }
                                                                                                                                                                                                        });

                                                                                                                                                                                                        // Curiosidades aleatórias
                                                                                                                                                                                                        const curiosities = [
                                                                                                                                                                                                            "As aves atuais são descendentes de dinossauros terópodes!",
                                                                                                                                                                                                                "O nome dinossauro significa 'lagarto terrível'.",
                                                                                                                                                                                                                    "Nem todos os dinossauros eram gigantes: alguns tinham tamanho semelhante ao de uma galinha.",
                                                                                                                                                                                                                        "Os fósseis podem preservar ossos, dentes, pegadas e até marcas de pele.",
                                                                                                                                                                                                                            "Os dinossauros não avianos desapareceram há cerca de 66 milhões de anos.",
                                                                                                                                                                                                                                "Alguns dinossauros tinham penas e estruturas semelhantes às das aves.",
                                                                                                                                                                                                                                    "A paleontologia também estuda fósseis de plantas e outros seres antigos, não apenas dinossauros."
                                                                                                                                                                                                                                    ];

                                                                                                                                                                                                                                    document.getElementById("exploreBtn").addEventListener("click", () => {
                                                                                                                                                                                                                                        const randomIndex = Math.floor(Math.random() * curiosities.length);

                                                                                                                                                                                                                                            modalText.innerHTML = `
                                                                                                                                                                                                                                                    <h2>🔍 Você sabia?</h2>
                                                                                                                                                                                                                                                            <p>${curiosities[randomIndex]}</p>
                                                                                                                                                                                                                                                                `;

                                                                                                                                                                                                                                                                    modal.classList.add("active");
                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                    