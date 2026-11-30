
const botao = document.querySelector(".btn");

botao.addEventListener("click", function () {
    console.log("Você está explorando o Nissan GT-R Nismo!");
    });

    const cards = document.querySelectorAll(".card");

    cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
                card.style.transition = "0.3s";
                    });

                        card.addEventListener("mouseleave", () => {
                                card.style.transform = "translateY(0)";
                                    });
                                    });

                                    console.log("Site GT-R Nismo carregado!");
                                    