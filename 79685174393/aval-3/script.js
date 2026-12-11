// ===== FUTEBOL TOTAL =====
let golBrasil = 0, golArgentina = 0, gols = 0, erros = 0, pontosQuiz = 0;
let perguntaAtual = 0;

const perguntas = [
  { p: 'Qual país ganhou mais Copas do Mundo?', certa: 'Brasil' },
    { p: 'Quantos jogadores tem em campo em cada time?', certa: '11' },
      { p: 'Qual jogador é conhecido como Rei do Futebol?', certa: 'Pelé' },
        { p: 'Quanto tempo dura uma partida oficial?', certa: '90 minutos' }
        ];
        const opcoes = [
          ['Brasil', 'Alemanha', 'Argentina', 'Itália'],
            ['9', '10', '11', '12'],
              ['Neymar', 'Pelé', 'Messi', 'CR7'],
                ['60 minutos', '80 minutos', '90 minutos', '120 minutos']
                ];

                function mostrar(id) {
                  document.querySelectorAll('.aba').forEach(a => a.classList.remove('ativa'));
                    document.getElementById(id).classList.add('ativa');
                    }

                    function gol(time) {
                      if (time === 'Brasil') { golBrasil++; document.getElementById('golBrasil').innerText = golBrasil; }
                        else { golArgentina++; document.getElementById('golArgentina').innerText = golArgentina; }
                          document.getElementById('tempo').innerText = 'GOOOL! ' + time + ' marcou! 🎉';
                            setTimeout(() => { document.getElementById('tempo').innerText = 'Tempo: 1º Tempo - 15 min'; }, 2000);
                            }

                            function curtir(btn) {
                              let span = btn.querySelector('span');
                                span.innerText = parseInt(span.innerText) + 1;
                                  btn.style.background = '#00a800';
                                    btn.innerText = '❤️ Curtiu! ' + span.innerText;
                                    }

                                    function votar(time) {
                                      document.getElementById('resultadoVoto').innerText = 'Você votou no ' + time + '! Boa escolha! 🔥';
                                      }

                                      function chutar(lado) {
                                        let goleiro = document.getElementById('goleiro');
                                          let bola = document.getElementById('bola');
                                            let ladoGoleiro = ['esquerda', 'meio', 'direita'][Math.floor(Math.random() * 3)];
                                              if (ladoGoleiro === 'esquerda') goleiro.style.left = '10%';
                                                if (ladoGoleiro === 'meio') goleiro.style.left = '45%';
                                                  if (ladoGoleiro === 'direita') goleiro.style.left = '80%';

                                                    if (lado === 'esquerda') bola.style.left = '10%';
                                                      if (lado === 'meio') bola.style.left = '47%';
                                                        if (lado === 'direita') bola.style.left = '80%';
                                                          bola.style.bottom = '150px';

                                                            setTimeout(() => {
                                                                if (lado === ladoGoleiro) {
                                                                      erros++;
                                                                            document.getElementById('erros').innerText = erros;
                                                                                  document.getElementById('msgPenalti').innerText = '😭 O goleiro defendeu! Tenta de novo!';
                                                                                      } else {
                                                                                            gols++;
                                                                                                  document.getElementById('gols').innerText = gols;
                                                                                                        document.getElementById('msgPenalti').innerText = 'GOOOOL! Você é craque! 🎉⚽';
                                                                                                            }
                                                                                                                bola.style.left = '47%';
                                                                                                                    bola.style.bottom = '10px';
                                                                                                                      }, 500);
                                                                                                                      }

                                                                                                                      function responder(resposta, btn) {
                                                                                                                        let certa = perguntas[perguntaAtual].certa;
                                                                                                                          if (resposta === certa) {
                                                                                                                              pontosQuiz += 10;
                                                                                                                                  document.getElementById('msgQuiz').innerText = '✅ Acertou! +10 pontos!';
                                                                                                                                    } else {
                                                                                                                                        document.getElementById('msgQuiz').innerText = '❌ Errou! A certa era: ' + certa;
                                                                                                                                          }
                                                                                                                                            document.getElementById('pontosQuiz').innerText = pontosQuiz;
                                                                                                                                            }

                                                                                                                                            function proximaPergunta() {
                                                                                                                                              perguntaAtual = (perguntaAtual + 1) % perguntas.length;
                                                                                                                                                document.getElementById('pergunta').innerText = perguntas[perguntaAtual].p;
                                                                                                                                                  let botoes = document.querySelectorAll('.quiz-btns button');
                                                                                                                                                    botoes.forEach((b, i) => {
                                                                                                                                                        b.innerText = opcoes[perguntaAtual][i];
                                                                                                                                                            b.onclick = function() { responder(opcoes[perguntaAtual][i], this); };
                                                                                                                                                              });
                                                                                                                                                                document.getElementById('msgQuiz').innerText = '';
                                                                                                                                                                }