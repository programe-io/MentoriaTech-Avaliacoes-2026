// MENTORIAS TÉCNICAS V2 - JS DIFERENTE

// Boas-vindas com nome
let nomeAluno = prompt("Qual é o seu nome? Seja bem-vindo às Mentorias Técnicas V2!");
if (nomeAluno) {
  alert(`Olá, ${nomeAluno}! 👋 Que bom ter você aqui! Escolha sua mentoria abaixo.`);
  }

  // Contador regressivo para fechar turma
  let tempo = 300; // 5 minutos
  setInterval(() => {
    let min = Math.floor(tempo / 60);
      let seg = tempo % 60;
        let el = document.getElementById('contador');
          if (el) el.textContent = `Turma fecha em: ${min}:${seg < 10 ? '0' + seg : seg}`;
            tempo--;
              if (tempo < 0) tempo = 300;
              }, 1000);

              // Sorteio de brinde
              function sortearBrinde() {
                const brindes = ["1 mês grátis", "E-book de Excel", "Aula extra individual", "Certificado VIP", "Desconto de 20%"];
                  const sorteado = brindes[Math.floor(Math.random() * brindes.length)];
                    alert(`🎁 Você ganhou: ${sorteado}! Parabéns!`);
                    }

                    // Alerta de regras ao clicar
                    document.querySelectorAll('.btn-card').forEach((btn) => {
                      btn.addEventListener('click', (e) => {
                          e.preventDefault();
                              const curso = btn.closest('.card-v2').querySelector('h2').textContent;
                                  const aceita = confirm(`Você escolheu: ${curso}\n\nRegras novas:\n- Chegar 10 min antes\n- Entregar desafio até domingo\n- Não vazar material\n\nConcorda?`);
                                      if (aceita) {
                                            alert(`Show! Vaga reservada em ${curso} ✅`);
                                                  sortearBrinde();
                                                      }
                                                        });
                                                        });

                                                        // Mostrar dica do dia
                                                        const dicas = [
                                                          "Dica: Pratique 30 min por dia, todo dia vale mais que 5h só no fim de semana.",
                                                            "Dica: Anote suas dúvidas durante a aula para não esquecer.",
                                                              "Dica: Refaça o projeto sozinho depois, sem olhar o vídeo.",
                                                                "Dica: Ensine um colega, quem ensina aprende 2x mais."
                                                                ];
                                                                const dicaHoje = dicas[Math.floor(Math.random() * dicas.length)];
                                                                console.log("DICA DO DIA: " + dicaHoje);

                                                                // Modo escuro já vem ligado nessa versão
                                                                document.body.classList.add('modo-escuro');