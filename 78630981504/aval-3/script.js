
const pontosTexto = document.getElementById("pontos");
const tempoTexto = document.getElementById("tempo");
const mensagem = document.getElementById("mensagem");
const estrela = document.getElementById("estrela");
const floresta = document.getElementById("floresta");

const iniciar = document.getElementById("iniciar");
const reiniciar = document.getElementById("reiniciar");

let pontos = 0;
let tempo = 30;
let intervalo;
let jogoAtivo = false;

function moverEstrela() {
    const largura = floresta.clientWidth - 55;
        const altura = floresta.clientHeight - 55;

            const x = Math.random() * largura;
                const y = Math.random() * altura;

                    estrela.style.left = x + "px";
                        estrela.style.top = y + "px";
                        }

                        function começarJogo() {
                            if (jogoAtivo) return;

                                pontos = 0;
                                    tempo = 30;
                                        jogoAtivo = true;

                                            pontosTexto.textContent = pontos;
                                                tempoTexto.textContent = tempo;

                                                    mensagem.textContent = "Encontre as estrelas mágicas! ⭐";

                                                        iniciar.disabled = true;
                                                            estrela.style.display = "block";

                                                                moverEstrela();

                                                                    intervalo = setInterval(() => {
                                                                            tempo--;

                                                                                    tempoTexto.textContent = tempo;

                                                                                            if (tempo <= 0) {
                                                                                                        finalizarJogo();
                                                                                                                }

                                                                                                                    }, 1000);
                                                                                                                    }

                                                                                                                    function finalizarJogo() {
                                                                                                                        clearInterval(intervalo);

                                                                                                                            jogoAtivo = false;

                                                                                                                                estrela.style.display = "none";
                                                                                                                                    iniciar.disabled = false;

                                                                                                                                        mensagem.textContent =
                                                                                                                                                "Aventura finalizada! Você conseguiu " +
                                                                                                                                                        pontos + " pontos! 🏆";
                                                                                                                                                        }

                                                                                                                                                        estrela.addEventListener("click", () => {

                                                                                                                                                            if (!jogoAtivo) return;

                                                                                                                                                                pontos += 10;

                                                                                                                                                                    pontosTexto.textContent = pontos;

                                                                                                                                                                        mensagem.textContent = "Você encontrou uma estrela! +10 ⭐";

                                                                                                                                                                            moverEstrela();

                                                                                                                                                                            });

                                                                                                                                                                            function reiniciarJogo() {
                                                                                                                                                                                clearInterval(intervalo);

                                                                                                                                                                                    pontos = 0;
                                                                                                                                                                                        tempo = 30;
                                                                                                                                                                                            jogoAtivo = false;

                                                                                                                                                                                                pontosTexto.textContent = pontos;
                                                                                                                                                                                                    tempoTexto.textContent = tempo;

                                                                                                                                                                                                        mensagem.textContent = "Prepare-se para explorar a floresta!";

                                                                                                                                                                                                            estrela.style.display = "block";

                                                                                                                                                                                                                iniciar.disabled = false;

                                                                                                                                                                                                                    moverEstrela();
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    iniciar.addEventListener("click", começarJogo);
                                                                                                                                                                                                                    reiniciar.addEventListener("click", reiniciarJogo);

                                                                                                                                                                                                                    moverEstrela();
                                                                                                                                                                                                                    