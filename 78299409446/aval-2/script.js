// Projeto de Thauanny Maria Reis Costa

// Animação de entrada dos elementos

const elementos = document.querySelectorAll(
    ".card, .destaque, .conteudo, .imagem"
    );

    const observador = new IntersectionObserver(
        (entradas) => {

                entradas.forEach((entrada) => {

                            if (entrada.isIntersecting) {

                                            entrada.target.classList.add("visivel");

                                                        }

                                                                });

                                                                    },
                                                                        {
                                                                                threshold: 0.15
                                                                                    }
                                                                                    );

                                                                                    elementos.forEach((elemento) => {

                                                                                        elemento.classList.add("animar");

                                                                                            observador.observe(elemento);

                                                                                            });

                                                                                            // Botão de navegação

                                                                                            const botoes = document.querySelectorAll(".botao");

                                                                                            botoes.forEach((botao) => {

                                                                                                botao.addEventListener("click", function () {

                                                                                                        this.style.transform = "scale(0.95)";

                                                                                                                setTimeout(() => {

                                                                                                                            this.style.transform = "";

                                                                                                                                    }, 200);

                                                                                                                                        });

                                                                                                                                        });

                                                                                                                                        // Mensagem no console

                                                                                                                                        console.log(
                                                                                                                                            "Site desenvolvido por Thauanny Maria Reis Costa"
                                                                                                                                            );