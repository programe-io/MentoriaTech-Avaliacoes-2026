
const perguntas = [
    {
            pergunta: "Qual é a cor do céu?",
                    opcoes: ["Azul", "Verde", "Rosa"],
                            resposta: "Azul"
                                },
                                    {
                                            pergunta: "Quantos dias tem uma semana?",
                                                    opcoes: ["5", "7", "10"],
                                                            resposta: "7"
                                                                },
                                                                    {
                                                                            pergunta: "Qual animal mia?",
                                                                                    opcoes: ["Gato", "Cachorro", "Leão"],
                                                                                            resposta: "Gato"
                                                                                                },
                                                                                                    {
                                                                                                            pergunta: "Qual é o nosso planeta?",
                                                                                                                    opcoes: ["Marte", "Terra", "Lua"],
                                                                                                                            resposta: "Terra"
                                                                                                                                }
                                                                                                                                ];

                                                                                                                                let atual = 0;
                                                                                                                                let pontos = 0;

                                                                                                                                function mostrarPergunta() {
                                                                                                                                    document.getElementById("pergunta").innerText =
                                                                                                                                            perguntas[atual].pergunta;

                                                                                                                                                const area = document.getElementById("opcoes");
                                                                                                                                                    area.innerHTML = "";

                                                                                                                                                        perguntas[atual].opcoes.forEach(opcao => {
                                                                                                                                                                const botao = document.createElement("button");
                                                                                                                                                                        botao.innerText = opcao;

                                                                                                                                                                                botao.onclick = () => verificarResposta(opcao);

                                                                                                                                                                                        area.appendChild(botao);
                                                                                                                                                                                            });
                                                                                                                                                                                            }

                                                                                                                                                                                            function verificarResposta(escolha) {
                                                                                                                                                                                                if (escolha === perguntas[atual].resposta) {
                                                                                                                                                                                                        pontos++;
                                                                                                                                                                                                                document.getElementById("resultado").innerText =
                                                                                                                                                                                                                            "Muito bem! Você acertou! ❤️";
                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                        document.getElementById("resultado").innerText =
                                                                                                                                                                                                                                                    "Não foi dessa vez! 💗";
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                            document.getElementById("pontos").innerText =
                                                                                                                                                                                                                                                                    "Pontos: " + pontos;

                                                                                                                                                                                                                                                                        atual++;

                                                                                                                                                                                                                                                                            if (atual < perguntas.length) {
                                                                                                                                                                                                                                                                                    setTimeout(mostrarPergunta, 1000);
                                                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                                                setTimeout(() => {
                                                                                                                                                                                                                                                                                                            document.querySelector(".caixa").innerHTML =
                                                                                                                                                                                                                                                                                                                            `<h1>Fim do jogo! 🎉</h1>
                                                                                                                                                                                                                                                                                                                                            <p>Você acertou ${pontos} de ${perguntas.length}!</p>
                                                                                                                                                                                                                                                                                                                                                            <button onclick="location.reload()">
                                                                                                                                                                                                                                                                                                                                                                                Jogar novamente
                                                                                                                                                                                                                                                                                                                                                                                                </button>`;
                                                                                                                                                                                                                                                                                                                                                                                                        }, 1000);
                                                                                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                            mostrarPergunta();
                                                                                                                                                                                                                                                                                                                                                                                                            