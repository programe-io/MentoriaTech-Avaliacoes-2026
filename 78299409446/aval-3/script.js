// Desenvolvido por Thauanny Maria Reis Costa

// Animação de entrada dos elementos

const elementos = document.querySelectorAll(
    ".card, .destaque, .frase, .item"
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

                                                                                            // Efeito de movimento no fundo

                                                                                            document.addEventListener("mousemove", (evento) => {

                                                                                                const fundo = document.querySelector(".fundo");

                                                                                                    const x = evento.clientX / window.innerWidth;
                                                                                                        const y = evento.clientY / window.innerHeight;

                                                                                                            fundo.style.transform =
                                                                                                                    `translate(${x * 20}px, ${y * 20}px)`;

                                                                                                                    });

                                                                                                                    // Mensagem de identificação do projeto

                                                                                                                    console.log(
                                                                                                                        "Projeto de desigualdade social criado por Thauanny Maria Reis Costa."
                                                                                                                        );