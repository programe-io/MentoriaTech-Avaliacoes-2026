const tabuleiro = document.getElementById("tabuleiro");
const status = document.getElementById("status");

const pecas = [
    ["♜","♞","♝","♛","♚","♝","♞","♜"],
        ["♟","♟","♟","♟","♟","♟","♟","♟"],
            ["","","","","","","",""],
                ["","","","","","","",""],
                    ["","","","","","","",""],
                        ["","","","","","","",""],
                            ["♙","♙","♙","♙","♙","♙","♙","♙"],
                                ["♖","♘","♗","♕","♔","♗","♘","♖"]
                                ];

                                let selecionada = null;
                                let pontos = 0;
                                let vitorias = 0;
                                let nivel = 1;
                                let segundos = 300;
                                let intervalo = null;

                                function criarTabuleiro() {
                                    tabuleiro.innerHTML = "";

                                        for (let l = 0; l < 8; l++) {
                                                for (let c = 0; c < 8; c++) {
                                                            const casa = document.createElement("div");

                                                                        casa.classList.add("casa");

                                                                                    casa.classList.add(
                                                                                                    (l + c) % 2 === 0 ? "clara" : "escura"
                                                                                                                );

                                                                                                                            casa.textContent = pecas[l][c];

                                                                                                                                        casa.addEventListener("click", () => selecionar(l, c, casa));

                                                                                                                                                    tabuleiro.appendChild(casa);
                                                                                                                                                            }
                                                                                                                                                                }
                                                                                                                                                                }

                                                                                                                                                                function selecionar(linha, coluna, casa) {
                                                                                                                                                                    document.querySelectorAll(".casa").forEach(c => {
                                                                                                                                                                            c.classList.remove("selecionada");
                                                                                                                                                                                });

                                                                                                                                                                                    casa.classList.add("selecionada");

                                                                                                                                                                                        selecionada = { linha, coluna };

                                                                                                                                                                                            const peca = pecas[linha][coluna];

                                                                                                                                                                                                if (peca) {
                                                                                                                                                                                                        status.textContent = "Peça selecionada: " + peca;
                                                                                                                                                                                                            } else {
                                                                                                                                                                                                                    status.textContent = "Casa vazia selecionada.";
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        function iniciarDesafio(tipo) {
                                                                                                                                                                                                                            status.textContent = "Desafio selecionado: " + tipo;

                                                                                                                                                                                                                                if (tipo === "Iniciante") {
                                                                                                                                                                                                                                        pontos += 10;
                                                                                                                                                                                                                                            } else if (tipo === "Intermediário") {
                                                                                                                                                                                                                                                    pontos += 20;
                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                pontos += 30;
                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                        atualizarPainel();
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        function atualizarPainel() {
                                                                                                                                                                                                                                                                            document.getElementById("pontos").textContent = pontos;

                                                                                                                                                                                                                                                                                document.getElementById("vitorias").textContent = vitorias;

                                                                                                                                                                                                                                                                                    nivel = Math.floor(pontos / 100) + 1;

                                                                                                                                                                                                                                                                                        document.getElementById("nivel").textContent = nivel;

                                                                                                                                                                                                                                                                                            document.getElementById("xpRanking").textContent = pontos + " XP";
                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                            function atualizarCronometro() {
                                                                                                                                                                                                                                                                                                const minutos = Math.floor(segundos / 60);
                                                                                                                                                                                                                                                                                                    const restantes = segundos % 60;

                                                                                                                                                                                                                                                                                                        document.getElementById("cronometro").textContent =
                                                                                                                                                                                                                                                                                                                String(minutos).padStart(2, "0") + ":" +
                                                                                                                                                                                                                                                                                                                        String(restantes).padStart(2, "0");

                                                                                                                                                                                                                                                                                                                            if (segundos <= 0) {
                                                                                                                                                                                                                                                                                                                                    clearInterval(intervalo);
                                                                                                                                                                                                                                                                                                                                            intervalo = null;
                                                                                                                                                                                                                                                                                                                                                    status.textContent = "Tempo encerrado!";
                                                                                                                                                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                    segundos--;
                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                    function iniciarJogo() {
                                                                                                                                                                                                                                                                                                                                                                        if (intervalo) return;

                                                                                                                                                                                                                                                                                                                                                                            if (segundos <= 0) {
                                                                                                                                                                                                                                                                                                                                                                                    status.textContent = "Reinicie a partida para jogar novamente.";
                                                                                                                                                                                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                                                    status.textContent = "Partida iniciada! Bom jogo.";

                                                                                                                                                                                                                                                                                                                                                                                                        atualizarCronometro();

                                                                                                                                                                                                                                                                                                                                                                                                            intervalo = setInterval(atualizarCronometro, 1000);
                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                            function reiniciarJogo() {
                                                                                                                                                                                                                                                                                                                                                                                                                clearInterval(intervalo);
                                                                                                                                                                                                                                                                                                                                                                                                                    intervalo = null;

                                                                                                                                                                                                                                                                                                                                                                                                                        segundos = 300;
                                                                                                                                                                                                                                                                                                                                                                                                                            selecionada = null;

                                                                                                                                                                                                                                                                                                                                                                                                                                document.getElementById("cronometro").textContent = "05:00";

                                                                                                                                                                                                                                                                                                                                                                                                                                    status.textContent = "Partida reiniciada!";

                                                                                                                                                                                                                                                                                                                                                                                                                                        criarTabuleiro();
                                                                                                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                                                                                                        criarTabuleiro();
                                                                                                                                                                                                                                                                                                                                                                                                                                        atualizarPainel();