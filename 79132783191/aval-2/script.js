const perguntas = [
      {
          pergunta: "Qual é a capital do Brasil?",
              alternativas: ["São Paulo", "Rio de Janeiro", "Brasília", "Belo Horizonte"],
                  correta: 2
                    },
                      {
                          pergunta: "Quantos lados tem um triângulo?",
                              alternativas: ["2", "3", "4", "5"],
                                  correta: 1
                                    },
                                      {
                                          pergunta: "Qual planeta é conhecido como Planeta Vermelho?",
                                              alternativas: ["Vênus", "Marte", "Júpiter", "Saturno"],
                                                  correta: 1
                                                    },
                                                      {
                                                          pergunta: "Quem pintou a Mona Lisa?",
                                                              alternativas: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"],
                                                                  correta: 2
                                                                    },
                                                                      {
                                                                          pergunta: "Qual é o maior oceano do mundo?",
                                                                              alternativas: ["Atlântico", "Índico", "Ártico", "Pacífico"],
                                                                                  correta: 3
                                                                                    }
                                                                                    ];

                                                                                    let perguntaAtual = 0;
                                                                                    let pontos = 0;
                                                                                    let bloqueado = false;

                                                                                    function comecar() {
                                                                                      document.getElementById('tela-inicio').style.display = 'none';
                                                                                        document.getElementById('tela-quiz').style.display = 'block';
                                                                                          mostrarPergunta();
                                                                                          }

                                                                                          function mostrarPergunta() {
                                                                                            bloqueado = false;
                                                                                              const p = perguntas[perguntaAtual];

                                                                                                document.getElementById('numero-pergunta').innerText = `Pergunta \( {perguntaAtual + 1}/ \){perguntas.length}`;
                                                                                                  document.getElementById('pontuacao').innerText = `Pontos: ${pontos}`;
                                                                                                    document.getElementById('pergunta').innerText = p.pergunta;

                                                                                                      const container = document.getElementById('alternativas');
                                                                                                        container.innerHTML = '';

                                                                                                          p.alternativas.forEach((alt, index) => {
                                                                                                              const div = document.createElement('div');
                                                                                                                  div.className = 'alternativa';
                                                                                                                      div.innerText = alt;
                                                                                                                          div.onclick = () => responder(index);
                                                                                                                              container.appendChild(div);
                                                                                                                                });
                                                                                                                                }

                                                                                                                                function responder(index) {
                                                                                                                                  if (bloqueado) return;
                                                                                                                                    bloqueado = true;

                                                                                                                                      const p = perguntas[perguntaAtual];
                                                                                                                                        const alternativas = document.querySelectorAll('.alternativa');

                                                                                                                                          if (index === p.correta) {
                                                                                                                                              pontos++;
                                                                                                                                                  alternativas[index].classList.add('correta');
                                                                                                                                                    } else {
                                                                                                                                                        alternativas[index].classList.add('errada');
                                                                                                                                                            alternativas[p.correta].classList.add('correta');
                                                                                                                                                              }

                                                                                                                                                                document.getElementById('pontuacao').innerText = `Pontos: ${pontos}`;

                                                                                                                                                                  setTimeout(() => {
                                                                                                                                                                      perguntaAtual++;
                                                                                                                                                                          if (perguntaAtual < perguntas.length) {
                                                                                                                                                                                mostrarPergunta();
                                                                                                                                                                                    } else {
                                                                                                                                                                                          mostrarResultado();
                                                                                                                                                                                              }
                                                                                                                                                                                                }, 1200);
                                                                                                                                                                                                }

                                                                                                                                                                                                function mostrarResultado() {
                                                                                                                                                                                                  document.getElementById('tela-quiz').style.display = 'none';
                                                                                                                                                                                                    document.getElementById('tela-final').style.display = 'block';

                                                                                                                                                                                                      const total = perguntas.length;
                                                                                                                                                                                                        let mensagem = '';

                                                                                                                                                                                                          if (pontos === total) mensagem = `Perfeito! Você acertou todas as ${total}!`;
                                                                                                                                                                                                            else if (pontos >= total * 0.7) mensagem = `Muito bem
]