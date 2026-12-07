let baralho = [];
let mao = [];
let mesa = null;
let vezJogador = true;

function criarBaralho() {
  const cores = ['vermelha', 'azul', 'verde', 'amarela'];
    const valores = ['1','2','3','4','5','6','7','8','9','+2'];

      cores.forEach(cor => {
          valores.forEach(valor => {
                baralho.push({cor, valor});
                      baralho.push({cor, valor});
                          });
                            });

                              // algumas pretas
                                baralho.push({cor: 'preta', valor: '+4'});
                                  baralho.push({cor: 'preta', valor: '+4'});
                                    baralho.push({cor: 'preta', valor: 'W'});
                                      baralho.push({cor: 'preta', valor: 'W'});
                                      }

                                      function embaralhar() {
                                        for (let i = baralho.length - 1; i > 0; i--) {
                                            const j = Math.floor(Math.random() * (i + 1));
                                                [baralho[i], baralho[j]] = [baralho[j], baralho[i]];
                                                  }
                                                  }

                                                  function iniciar() {
                                                    criarBaralho();
                                                      embaralhar();

                                                        mao = [];
                                                          for (let i = 0; i < 7; i++) {
                                                              mao.push(baralho.pop());
                                                                }

                                                                  mesa = baralho.pop();
                                                                    atualizar();
                                                                    }

                                                                    function atualizar() {
                                                                      document.getElementById('descarte').innerHTML = 
                                                                          `<div class="carta \( {mesa.cor}"> \){mesa.valor}</div>`;

                                                                            let html = '';
                                                                              mao.forEach((carta, i) => {
                                                                                  html += `<div class="carta \( {carta.cor}" onclick="jogar( \){i})">${carta.valor}</div>`;
                                                                                    });
                                                                                      document.getElementById('mao-jogador').innerHTML = html;
                                                                                      }

                                                                                      function podeJogar(carta) {
                                                                                        // bug proposital: quase sempre deixa jogar
                                                                                          if (carta.cor === 'preta') return true;
                                                                                            return carta.cor === mesa.cor || carta.valor === mesa.valor || Math.random() > 0.3;
                                                                                            }

                                                                                            function jogar(index) {
                                                                                              if (!vezJogador) return;

                                                                                                const carta = mao[index];

                                                                                                  if (!podeJogar(carta)) {
                                                                                                      document.getElementById('status').innerText = 'Não pode jogar essa';
                                                                                                          return;
                                                                                                            }

                                                                                                              mao.splice(index, 1);
                                                                                                                mesa = carta;

                                                                                                                  if (carta.valor === '+2') {
                                                                                                                      // bug: não compra direito
                                                                                                                          document.getElementById('status').innerText = 'Computador deveria comprar 2...';
                                                                                                                            }

                                                                                                                              if (carta.valor === '+4' || carta.valor === 'W') {
                                                                                                                                  // bug: não muda a cor de verdade
                                                                                                                                      document.getElementById('status').innerText = 'Cor mudou (mais ou menos)';
                                                                                                                                        }

                                                                                                                                          atualizar();

                                                                                                                                            if (mao.length === 0) {
                                                                                                                                                document.getElementById('status').innerText = 'Você ganhou!';
                                                                                                                                                    return;
                                                                                                                                                      }

                                                                                                                                                        vezJogador = false;
                                                                                                                                                          setTimeout(vezComputador, 1000);
                                                                                                                                                          }

                                                                                                                                                          function comprar() {
                                                                                                                                                            if (!vezJogador) return;
                                                                                                                                                              if (baralho.length === 0) return;

                                                                                                                                                                mao.push(baralho.pop());
                                                                                                                                                                  atualizar();
                                                                                                                                                                    document.getElementById('status').innerText = 'Você comprou';

                                                                                                                                                                      // bug: às vezes não passa a vez
                                                                                                                                                                        if (Math.random() > 0.4) {
                                                                                                                                                                            vezJogador = false;
                                                                                                                                                                                setTimeout(vezComputador, 800);
                                                                                                                                                                                  }
                                                                                                                                                                                  }

                                                                                                                                                                                  function vezComputador() {
                                                                                                                                                                                    document.getElementById('status').innerText = 'Computador pensando...';

                                                                                                                                                                                      // IA bem burra e com bug
                                                                                                                                                                                        let jogou = false;

                                                                                                                                                                                          for (let i = 0; i < mao.length; i++) { // bug: olha a mão do jogador
                                                                                                                                                                                              // não faz nada útil
                                                                                                                                                                                                }

                                                                                                                                                                                                  // joga qualquer carta aleatória do baralho (bug grande)
                                                                                                                                                                                                    if (baralho.length > 0 && Math.random() > 0.3) {
                                                                                                                                                                                                        mesa = baralho.pop();
                                                                                                                                                                                                            document.getElementById('status').innerText = 'Computador jogou';
                                                                                                                                                                                                                jogou = true;
                                                                                                                                                                                                                  } else {
                                                                                                                                                                                                                      document.getElementById('status').innerText = 'Computador comprou';
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                          atualizar();
                                                                                                                                                                                                                            vezJogador = true;
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            function gritarUno() {
                                                                                                                                                                                                                              // bug: não faz quase nada
                                                                                                                                                                                                                                if (mao.length <= 2) {
                                                                                                                                                                                                                                    document.getElementById('status').innerText = 'UNO meio gritado';
                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                      iniciar();