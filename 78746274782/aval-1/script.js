// --- 1. DATA E SAUDAÇÃO ---
function atualizarCabecalho() {
    const agora = new Date();
        const hora = agora.getHours();
            const saudacaoEl = document.getElementById('saudacao');
                
                    if (hora < 12) saudacaoEl.textContent = 'Bom dia! ☀️';
                        else if (hora < 18) saudacaoEl.textContent = 'Boa tarde! 🌤️';
                            else saudacaoEl.textContent = 'Boa noite! 🌙';

                                const opcoes = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                                    document.getElementById('data-atual').textContent = agora.toLocaleDateString('pt-BR', opcoes);
                                    }

                                    // --- 2. MODO ESCURO ---
                                    const btnTema = document.getElementById('btn-tema');
                                    btnTema.addEventListener('click', () => {
                                        document.body.classList.toggle('dark-mode');
                                            const isDark = document.body.classList.contains('dark-mode');
                                                btnTema.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
                                                    localStorage.setItem('tema', isDark ? 'dark' : 'light');
                                                    });

                                                    if (localStorage.getItem('tema') === 'dark') {
                                                        document.body.classList.add('dark-mode');
                                                            btnTema.textContent = '☀️ Modo Claro';
                                                            }

                                                            // --- 3. LISTA DE TAREFAS (COM LOCALSTORAGE) ---
                                                            const formTarefa = document.getElementById('form-tarefa');
                                                            const inputTarefa = document.getElementById('input-tarefa');
                                                            const listaTarefas = document.getElementById('lista-tarefas');

                                                            let tarefas = JSON.parse(localStorage.getItem('minhasTarefas')) || [];

                                                            function renderizarTarefas() {
                                                                listaTarefas.innerHTML = '';
                                                                    tarefas.forEach((tarefa, index) => {
                                                                            const li = document.createElement('li');
                                                                                    if (tarefa.concluida) li.classList.add('concluida');

                                                                                            const span = document.createElement('span');
                                                                                                    span.textContent = tarefa.texto;
                                                                                                            span.addEventListener('click', () => alternarTarefa(index));

                                                                                                                    const btnRemover = document.createElement('button');
                                                                                                                            btnRemover.textContent = 'X';
                                                                                                                                    btnRemover.classList.add('btn-remover');
                                                                                                                                            btnRemover.addEventListener('click', () => removerTarefa(index));

                                                                                                                                                    li.appendChild(span);
                                                                                                                                                            li.appendChild(btnRemover);
                                                                                                                                                                    listaTarefas.appendChild(li);
                                                                                                                                                                        });
                                                                                                                                                                            localStorage.setItem('minhasTarefas', JSON.stringify(tarefas));
                                                                                                                                                                            }

                                                                                                                                                                            formTarefa.addEventListener('submit', (e) => {
                                                                                                                                                                                e.preventDefault();
                                                                                                                                                                                    const texto = inputTarefa.value.trim();
                                                                                                                                                                                        if (texto) {
                                                                                                                                                                                                tarefas.push({ texto, concluida: false });
                                                                                                                                                                                                        inputTarefa.value = '';
                                                                                                                                                                                                                renderizarTarefas();
                                                                                                                                                                                                                    }
                                                                                                                                                                                                                    });

                                                                                                                                                                                                                    function alternarTarefa(index) {
                                                                                                                                                                                                                        tarefas[index].concluida = !tarefas[index].concluida;
                                                                                                                                                                                                                            renderizarTarefas();
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            function removerTarefa(index) {
                                                                                                                                                                                                                                tarefas.splice(index, 1);
                                                                                                                                                                                                                                    renderizarTarefas();
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    // --- 4. TIMER POMODORO ---
                                                                                                                                                                                                                                    let tempoRestante = 25 * 60;
                                                                                                                                                                                                                                    let intervaloTimer = null;
                                                                                                                                                                                                                                    const timerDisplay = document.getElementById('timer');

                                                                                                                                                                                                                                    function atualizarDisplayTimer() {
                                                                                                                                                                                                                                        const minutos = Math.floor(tempoRestante / 60).toString().padStart(2, '0');
                                                                                                                                                                                                                                            const segundos = (tempoRestante % 60).toString().padStart(2, '0');
                                                                                                                                                                                                                                                timerDisplay.textContent = `${minutos}:${segundos}`;
                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                document.getElementById('btn-iniciar').addEventListener('click', () => {
                                                                                                                                                                                                                                                    if (intervaloTimer) return;
                                                                                                                                                                                                                                                        intervaloTimer = setInterval(() => {
                                                                                                                                                                                                                                                                if (tempoRestante > 0) {
                                                                                                                                                                                                                                                                            tempoRestante--;
                                                                                                                                                                                                                                                                                        atualizarDisplayTimer();
                                                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                                                            clearInterval(intervaloTimer);
                                                                                                                                                                                                                                                                                                                        intervaloTimer = null;
                                                                                                                                                                                                                                                                                                                                    alert('Tempo de foco concluído! Faça uma pausa.');
                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                                }, 1000);
                                                                                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                                                                                document.getElementById('btn-pausar').addEventListener('click', () => {
                                                                                                                                                                                                                                                                                                                                                    clearInterval(intervaloTimer);
                                                                                                                                                                                                                                                                                                                                                        intervaloTimer = null;
                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                        document.getElementById('btn-resetar').addEventListener('click', () => {
                                                                                                                                                                                                                                                                                                                                                            clearInterval(intervaloTimer);
                                                                                                                                                                                                                                                                                                                                                                intervaloTimer = null;
                                                                                                                                                                                                                                                                                                                                                                    tempoRestante = 25 * 60;
                                                                                                                                                                                                                                                                                                                                                                        atualizarDisplayTimer();
                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                        // --- 5. BLOCO DE NOTAS ---
                                                                                                                                                                                                                                                                                                                                                                        const blocoNotas = document.getElementById('bloco-notas');
                                                                                                                                                                                                                                                                                                                                                                        blocoNotas.value = localStorage.getItem('minhasNotas') || '';

                                                                                                                                                                                                                                                                                                                                                                        blocoNotas.addEventListener('input', () => {
                                                                                                                                                                                                                                                                                                                                                                            localStorage.setItem('minhasNotas', blocoNotas.value);
                                                                                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                                                                            // Inicialização
                                                                                                                                                                                                                                                                                                                                                                            atualizarCabecalho();
                                                                                                                                                                                                                                                                                                                                                                            renderizarTarefas();