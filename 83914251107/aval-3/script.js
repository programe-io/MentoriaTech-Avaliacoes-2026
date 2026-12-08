const perguntas = [
      {
          pergunta: "Qual ritmo é muito popular no Nordeste?",
              opcoes: ["Forró", "Valsa", "Blues"],
                  correta: 0
                    },
                      {
                          pergunta: "Qual instrumento é bastante usado no samba?",
                              opcoes: ["Pandeiro", "Harpa", "Flauta doce"],
                                  correta: 0
                                    },
                                      {
                                          pergunta: "Qual ritmo brasileiro é conhecido pelo desfile de escolas de samba?",
                                              opcoes: ["Samba", "Reggae", "Rock"],
                                                  correta: 0
                                                    },
                                                      {
                                                          pergunta: "O sertanejo é um gênero musical:",
                                                              opcoes: ["Brasileiro", "Africano", "Japonês"],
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
                                                                                                                            document.getElementById("resultado").innerText = "Parabéns! Resposta certa!";
                                                                                                                                  } else {
                                                                                                                                          document.getElementById("resultado").innerText = "Resposta errada! Continue tentando!";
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
                                                                                                                                                                                    document.getElementById("pergunta").innerText = "Quiz concluído!";
                                                                                                                                                                                        document.getElementById("opcoes").innerHTML = "";
                                                                                                                                                                                            document.getElementById("resultado").innerText =
                                                                                                                                                                                                  "Você acertou " + pontos + " de " + perguntas.length + " questões!";
                                                                                                                                                                                                    }
                                                                                                                                                                                                    }

                                                                                                                                                                                                    mostrar();
]