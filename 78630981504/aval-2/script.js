
const pontosTexto = document.getElementById("pontos");
const tempoTexto = document.getElementById("tempo");
const mensagem = document.getElementById("mensagem");
const tesouro = document.getElementById("tesouro");
const oceano = document.getElementById("oceano");
const iniciar = document.getElementById("iniciar");
const reiniciar = document.getElementById("reiniciar");

let pontos = 0;
let tempo = 30;
let intervalo;
let jogoAtivo = false;

const tesouros = ["🪙", "💎", "⭐", "🐚", "🏆"];

function moverTesouro() {
    const largura = oceano.clientWidth - 55;
        const altura = oceano.clientHeight - 55;

            const x = Math.random() * largura;
                const y = Math.random() * altura;

                    tesouro.style.left = x + "px";
                        tesouro.style.top = y + "px";

                            const indice = Math.floor(Math.random() * tesouros.length);
                                tesouro.textContent = tesouros[indice];
                                }

                                function começarJogo() {
                                    if (jogoAtivo) return;

                                        pontos = 0;
                                            tempo = 30;
                                                jogoAtivo = true;

                                                    pontosTexto.textContent = pontos;
                                                        tempoTexto.textContent = tempo;
                                                            mensagem.textContent = "Encontre os tesouros! Boa sorte!";

                                                                iniciar.disabled = true;
                                                                    tesouro.style.display = "block";

                                                                        moverTesouro();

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

                                                                                                                                        tesouro.style.display = "none";
                                                                                                                                            iniciar.disabled = false;

                                                                                                                                                mensagem.textContent =
                                                                                                                                                        "Fim da aventura! Você conseguiu " + pontos + " pontos! 🏆";
                                                                                                                                                        }

                                                                                                                                                        tesouro.addEventListener("click", () => {
                                                                                                                                                            if (!jogoAtivo) return;

                                                                                                                                                                pontos += 10;
                                                                                                                                                                    pontosTexto.textContent = pontos;

                                                                                                                                                                        mensagem.textContent = "Tesouro encontrado! +10 pontos! 💎";

                                                                                                                                                                            moverTesouro();
                                                                                                                                                                            });

                                                                                                                                                                            function reiniciarJogo() {
                                                                                                                                                                                clearInterval(intervalo);

                                                                                                                                                                                    pontos = 0;
                                                                                                                                                                                        tempo = 30;
                                                                                                                                                                                            jogoAtivo = false;

                                                                                                                                                                                                pontosTexto.textContent = pontos;
                                                                                                                                                                                                    tempoTexto.textContent = tempo;

                                                                                                                                                                                                        mensagem.textContent = "Clique em começar para iniciar sua aventura!";

                                                                                                                                                                                                            tesouro.style.display = "block";
                                                                                                                                                                                                                iniciar.disabled = false;

                                                                                                                                                                                                                    moverTesouro();
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    iniciar.addEventListener("click", começarJogo);
                                                                                                                                                                                                                    reiniciar.addEventListener("click", reiniciarJogo);

                                                                                                                                                                                                                    moverTesouro();
                                                                                                                                                                                                                    