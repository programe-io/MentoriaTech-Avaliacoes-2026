// Dicionário com explicações dos fundamentos
const detalhesFundamentos = {
  saque: "Saque: É o movimento que inicia o rally. O jogador atrás da linha de fundo golpeia a bola para enviá-la por cima da rede para a quadra adversária.",
    recepcao: "Recepção (Manchete): Usada para defender o saque ou ataques fortes. O jogador une os antebraços para amortecer e direcionar a bola ao levantador.",
      levantamento: "Levantamento (Toque): Geralmente é o segundo toque da equipe. Feito com as pontas dos dedos acima da cabeça para preparar a bola ideal para o atacante.",
        ataque: "Ataque (Cortada): O terceiro toque, onde o jogador salta e golpeia a bola com força para baixo, tentando superar o bloqueio adversário.",
          bloqueio: "Bloqueio: Ação defensiva junto à rede, onde um ou mais jogadores saltam com os braços estendidos para interceptar o ataque rival."
          };

          // Função para exibir o texto do fundamento clicado
          function mostrarDetalhe(tipo) {
            const caixa = document.getElementById("info-fundamento");
              caixa.textContent = detalhesFundamentos[tipo];
              }

              // Lógica do Placar Interativo
              let pontosA = 0;
              let pontosB = 0;
              let jogoEncerrado = false;

              function somarPonto(time) {
                if (jogoEncerrado) return;

                  if (time === 'a') {
                      pontosA++;
                          document.getElementById("pontos-a").textContent = pontosA;
                            } else {
                                pontosB++;
                                    document.getElementById("pontos-b").textContent = pontosB;
                                      }

                                        verificarVencedor();
                                        }

                                        function verificarVencedor() {
                                          const status = document.getElementById("status-set");

                                            // Regra oficial: vence quem fizer 25 pontos com pelo menos 2 de diferença
                                              if (pontosA >= 25 && pontosA - pontosB >= 2) {
                                                  status.textContent = "🏆 Time A venceu o set!";
                                                      status.style.color = "#d97706";
                                                          jogoEncerrado = true;
                                                            } else if (pontosB >= 25 && pontosB - pontosA >= 2) {
                                                                status.textContent = "🏆 Time B venceu o set!";
                                                                    status.style.color = "#d97706";
                                                                        jogoEncerrado = true;
                                                                          } else if (pontosA >= 24 && pontosB >= 24) {
                                                                              status.textContent = "🔥 Vai a dois! Precisa abrir 2 pontos de vantagem.";
                                                                                }
                                                                                }

                                                                                function resetarPlacar() {
                                                                                  pontosA = 0;
                                                                                    pontosB = 0;
                                                                                      jogoEncerrado = false;
                                                                                        document.getElementById("pontos-a").textContent = "0";
                                                                                          document.getElementById("pontos-b").textContent = "0";
                                                                                            
                                                                                              const status = document.getElementById("status-set");
                                                                                                status.textContent = "Set em andamento (vai até 25 pontos)";
                                                                                                  status.style.color = "#0f766e";
                                                                                                  }
                                                                                                  