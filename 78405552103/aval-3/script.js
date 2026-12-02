
function mostrarMensagem() {
    const mensagem = document.getElementById("mensagem");

        mensagem.innerHTML = `
                Bruna, você é uma pessoa incrível! 💗
                        Nunca se esqueça do quanto você é especial.
                                Você merece toda a felicidade do mundo! ✨🥰
                                    `;

                                        mensagem.style.display = "block";

                                            criarCoracoes();
                                            }

                                            function criarCoracoes() {
                                                for (let i = 0; i < 20; i++) {
                                                        const coracao = document.createElement("div");

                                                                coracao.innerHTML = "💗";
                                                                        coracao.style.position = "fixed";
                                                                                coracao.style.left = Math.random() * 100 + "vw";
                                                                                        coracao.style.top = "100vh";
                                                                                                coracao.style.fontSize = "25px";
                                                                                                        coracao.style.pointerEvents = "none";
                                                                                                                coracao.style.zIndex = "999";

                                                                                                                        document.body.appendChild(coracao);

                                                                                                                                const duracao = Math.random() * 3 + 2;

                                                                                                                                        coracao.animate([
                                                                                                                                                    { transform: "translateY(0)", opacity: 1 },
                                                                                                                                                                { transform: "translateY(-110vh)", opacity: 0 }
                                                                                                                                                                        ], {
                                                                                                                                                                                    duration: duracao * 1000,
                                                                                                                                                                                                easing: "ease-out"
                                                                                                                                                                                                        });

                                                                                                                                                                                                                setTimeout(() => {
                                                                                                                                                                                                                            coracao.remove();
                                                                                                                                                                                                                                    }, duracao * 1000);
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        