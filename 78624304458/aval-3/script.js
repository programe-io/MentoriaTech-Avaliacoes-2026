
function voltarInicio() {
    window.scrollTo({
            top: 0,
                    behavior: "smooth"
                        });
                        }

                        // Animação da barra de progresso
                        const progresso = document.querySelector(".progresso");

                        let porcentagem = 50;

                        setInterval(() => {
                            porcentagem += 1;

                                if (porcentagem > 100) {
                                        porcentagem = 0;
                                            }

                                                progresso.style.width = porcentagem + "%";

                                                }, 500);
                                                