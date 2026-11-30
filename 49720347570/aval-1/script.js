// Elementos do DOM
const flaScoreEl = document.getElementById('fla-score');
const oppScoreEl = document.getElementById('opp-score');
const stadiumStatus = document.getElementById('stadium-status');

const btnGoal = document.getElementById('btn-goal');
const btnChant = document.getElementById('btn-chant');
const btnReset = document.getElementById('btn-reset');

// Variáveis de estado
let flaGoals = 0;
let oppGoals = 0;

// Cantos e frases históricas da Nação Rubro-Negra
const chants = [
    '"Uma vez Flamengo, sempre Flamengo! Flamengo sempre eu hei de ser!"',
        '"Em dezembro de 81, botou os ingleses na roda! 3 a 0 no Liverpool!"',
            '"Acima de tudo Rubro-Negro! Amor maior não tem igual!"',
                '"Conte comigo, Mengão! Acima de tudo Rubro-Negro!"',
                    '"Vencer, vencer, vencer! Uma vez Flamengo, Flamengo até morrer!"'
                    ];

                    // Atualiza a mensagem do estádio com destaque visual
                    function updateStatus(message) {
                        stadiumStatus.textContent = message;
                            stadiumStatus.style.transform = 'scale(1.03)';
                                setTimeout(() => {
                                        stadiumStatus.style.transform = 'scale(1)';
                                            }, 150);
                                            }

                                            // Evento: Gol do Flamengo
                                            btnGoal.addEventListener('click', () => {
                                                flaGoals++;
                                                    flaScoreEl.textContent = flaGoals;

                                                        // Efeito visual no número do placar
                                                            flaScoreEl.classList.add('goal-celebration');
                                                                setTimeout(() => {
                                                                        flaScoreEl.classList.remove('goal-celebration');
                                                                            }, 300);

                                                                                if (flaGoals === 1) {
                                                                                        updateStatus('GOOOOOOL DO MENGÃO! O Maracanã explode em festa!');
                                                                                            } else if (flaGoals === 3) {
                                                                                                    updateStatus('VIROU PASSEIO! 3 a 0 no placar, a torcida faz a ola!');
                                                                                                        } else {
                                                                                                                updateStatus(`GOOOOL! Mais um do Mais Querido! Placar: ${flaGoals} x ${oppGoals}`);
                                                                                                                    }
                                                                                                                    });

                                                                                                                    // Evento: Cantar Hino / Grito da Torcida
                                                                                                                    btnChant.addEventListener('click', () => {
                                                                                                                        const randomIndex = Math.floor(Math.random() * chants.length);
                                                                                                                            updateStatus(chants[randomIndex]);
                                                                                                                            });

                                                                                                                            // Evento: Zerar Placar
                                                                                                                            btnReset.addEventListener('click', () => {
                                                                                                                                flaGoals = 0;
                                                                                                                                    oppGoals = 0;
                                                                                                                                        flaScoreEl.textContent = flaGoals;
                                                                                                                                            oppScoreEl.textContent = oppGoals;
                                                                                                                                                updateStatus('Apita o árbitro! Começa o jogo no Maracanã.');
                                                                                                                                                });
                                                                                                                                                