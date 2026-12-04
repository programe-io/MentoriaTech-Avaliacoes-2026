const perguntas = [
      {
          pergunta: "1. Quem realizou a ação?",
              opcoes: ["Wesley", "Caneco", "Kid Bengala"],
                  resposta: "Wesley"
                    },
                      {
                          pergunta: "2. Qual é o verbo da oração?",
                              opcoes: ["Wesley", "Deu", "Caneco"],
                                  resposta: "Deu"
                                    },
                                      {
                                          pergunta: "3. Qual é o objeto direto?",
                                              opcoes: ["Kid Bengala", "Wesley", "Caneco"],
                                                  resposta: "Caneco"
                                                    },
                                                      {
                                                          pergunta: "4. Qual é o objeto indireto?",
                                                              opcoes: ["Deu", "Pro Kid Bengala", "Caneco"],
                                                                  resposta: "Pro Kid Bengala"
                                                                    },
                                                                      {
                                                                          pergunta: "5. Qual é a classificação do verbo dar?",
                                                                              opcoes: [
                                                                                    "Verbo intransitivo",
                                                                                          "Verbo transitivo direto",
                                                                                                "Verbo transitivo direto e indireto"
                                                                                                    ],
                                                                                                        resposta: "Verbo transitivo direto e indireto"
                                                                                                          }
                                                                                                          ];

                                                                                                          let pontuacao = 0;

                                                                                                          perguntas.forEach((p) => {
                                                                                                            let resposta = prompt(
                                                                                                                p.pergunta + "\n\n" + p.opcoes.join("\n")
                                                                                                                  );

                                                                                                                    if (resposta &&
                                                                                                                          p.opcoes.some(opcao =>
                                                                                                                                  opcao.toLowerCase() === resposta.toLowerCase()
                                                                                                                                        ) &&
                                                                                                                                              resposta.toLowerCase() === p.resposta.toLowerCase()) {
                                                                                                                                                  alert("Correto! 🎉");
                                                                                                                                                      pontuacao++;
                                                                                                                                                        } else {
                                                                                                                                                            alert("Resposta incorreta! A resposta certa é: " + p.resposta);
                                                                                                                                                              }
                                                                                                                                                              });

                                                                                                                                                              alert(
                                                                                                                                                                "Fim do questionário! 🏆\nVocê acertou " +
                                                                                                                                                                  pontuacao + " de " + perguntas.length + " questões."
                                                                                                                                                                  );
]