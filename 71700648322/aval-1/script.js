const tabuleiro = document.getElementById("tabuleiro-xadrez");
const informacao = document.getElementById("informacao");

const posicaoInicial = [
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
        ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
            ["", "", "", "", "", "", "", ""],
                ["", "", "", "", "", "", "", ""],
                    ["", "", "", "", "", "", "", ""],
                        ["", "", "", "", "", "", "", ""],
                            ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
                                ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
                                ];

                                const movimentos = {
                                    "♔": "O Rei pode se mover uma casa em qualquer direção.",
                                        "♚": "O Rei pode se mover uma casa em qualquer direção.",
                                            "♕": "A Dama pode se mover em linhas retas e diagonais.",
                                                "♛": "A Dama pode se mover em linhas retas e diagonais.",
                                                    "♖": "A Torre pode se mover na horizontal e na vertical.",
                                                        "♜": "A Torre pode se mover na horizontal e na vertical.",
                                                            "♗": "O Bispo pode se mover somente nas diagonais.",
                                                                "♝": "O Bispo pode se mover somente nas diagonais.",
                                                                    "♘": "O Cavalo se move em formato de L e pode saltar outras peças.",
                                                                        "♞": "O Cavalo se move em formato de L e pode saltar outras peças.",
                                                                            "♙": "O Peão avança uma casa e captura na diagonal.",
                                                                                "♟": "O Peão avança uma casa e captura na diagonal."
                                                                                };

                                                                                function criarTabuleiro() {
                                                                                    tabuleiro.innerHTML = "";

                                                                                        for (let linha = 0; linha < 8; linha++) {
                                                                                                for (let coluna = 0; coluna < 8; coluna++) {

                                                                                                            const casa = document.createElement("button");

                                                                                                                        casa.classList.add("casa");

                                                                                                                                    if ((linha + coluna) % 2 === 0) {
                                                                                                                                                    casa.classList.add("clara");
                                                                                                                                                                } else {
                                                                                                                                                                                casa.classList.add("escura");
                                                                                                                                                                                            }

                                                                                                                                                                                                        const peca = posicaoInicial[linha][coluna];

                                                                                                                                                                                                                    casa.textContent = peca;

                                                                                                                                                                                                                                casa.setAttribute(
                                                                                                                                                                                                                                                "aria-label",
                                                                                                                                                                                                                                                                peca ? "Peça " + peca : "Casa vazia"
                                                                                                                                                                                                                                                                            );

                                                                                                                                                                                                                                                                                        casa.addEventListener("click", function() {
                                                                                                                                                                                                                                                                                                        selecionarPeca(casa, peca);
                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                                tabuleiro.appendChild(casa);
                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                            function selecionarPeca(casa, peca) {

                                                                                                                                                                                                                                                                                                                                                document.querySelectorAll(".casa").forEach(function(item) {
                                                                                                                                                                                                                                                                                                                                                        item.classList.remove("selecionada");
                                                                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                                                                casa.classList.add("selecionada");

                                                                                                                                                                                                                                                                                                                                                                    if (peca === "") {
                                                                                                                                                                                                                                                                                                                                                                            informacao.innerHTML =
                                                                                                                                                                                                                                                                                                                                                                                        "<strong>Casa vazia</strong><br>Selecione uma peça para conhecer seu movimento.";
                                                                                                                                                                                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                                                        informacao.innerHTML =
                                                                                                                                                                                                                                                                                                                                                                                                                "<strong>Peça selecionada: " + peca + "</strong><br>" +
                                                                                                                                                                                                                                                                                                                                                                                                                        movimentos[peca];
                                                                                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                                                                                        criarTabuleiro();