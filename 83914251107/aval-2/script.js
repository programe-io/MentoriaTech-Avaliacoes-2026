const perguntas = [
      {
          pergunta: "Qual instrumento possui teclas?",
              opcoes: ["Violão", "Piano", "Bateria"],
                  correta: 1
                    },
                      {
                          pergunta: "Qual destes é um ritmo brasileiro?",
                              opcoes: ["Samba", "Rock", "Jazz"],
                                  correta: 0
                                    },
                                      {
                                          pergunta: "Qual instrumento é de percussão?",
                                              opcoes: ["Flauta", "Violino", "Tambor"],
                                                  correta: 2
                                                    },
                                                      {
                                                          pergunta: "O que é uma melodia?",
                                                              opcoes: ["Uma sequência de notas", "Um instrumento", "Um tipo de dança"],
                                                                  correta: 0
                                                                    }
                                                                    ];

                                                                    let atual = 0;
                                                                    let pontos = 0;
                                                                    let respondeu = false;

                                                                    function mostrar() {
                                                                      respondeu = false;
                                                                        document.getElementById("pergunta").innerText = perguntas[atual].pergunta;
                                                                          document.getElementById("opcoes").innerHTML = "";
                                                                            document.getElementById("resultado").innerText = "";

                                                                              perguntas[atual].opcoes.forEach((opcao, i) => {
                                                                                  let b = document.createElement("button");
                                                                                      b.innerText = opcao;
                                                                                          b.onclick = () => {
                                                                                                if (respondeu) return;
                                                                                                      respondeu = true;
                                                                                                            if (i === perguntas[atual].correta) {
                                                                                                                    pontos++;
                                                                                                                            document.getElementById("resultado").innerText = "Resposta correta!";
                                                                                                                                  } else {
                                                                                                                                          document.getElementById("resultado").innerText = "Resposta incorreta!";
                                                                                                                                                }
                                                                                                                                                    };
                                                                                                                                                        document.getElementById("opcoes").appendChild(b);
                                                                                                                                                          });
                                                                                                                                                          }

                                                                                                                                                          function proxima() {
                                                                                                                                                            if (!respondeu) {
                                                                                                                                                                document.getElementById("resultado").innerText = "Escolha uma alternativa primeiro!";
                                                                                                                                                                    return;
                                                                                                                                                                      }
                                                                                                                                                                        atual++;
                                                                                                                                                                          if (atual < perguntas.length) {
                                                                                                                                                                              mostrar();
                                                                                                                                                                                } else {
                                                                                                                                                                                    document.getElementById("pergunta").innerText = "Quiz finalizado!";
                                                                                                                                                                                        document.getElementById("opcoes").innerHTML = "";
                                                                                                                                                                                            document.getElementById("resultado").innerText =
                                                                                                                                                                                                  "Você acertou " + pontos + " de " + perguntas.length + " perguntas!";
                                                                                                                                                                                                    }
                                                                                                                                                                                                    }

                                                                                                                                                                                                    mostrar();
]