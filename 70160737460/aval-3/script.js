const entrada = document.getElementById('entrada');
const btnAdicionar = document.getElementById('btnAdicionar');
const lista = document.getElementById('lista');
const btnLimpar = document.getElementById('btnLimpar');
const total = document.getElementById('total');

// Carregar tarefas salvas
let tarefas = [];
atualizarTotal();

// Adicionar nova tarefa
btnAdicionar.addEventListener('click', function() {
    const texto = entrada.value.trim();
        
            if (texto === '') {
                    alert('⚠️ Digite uma tarefa!');
                            return;
                                }

                                    const tarefa = {
                                            id: Date.now(),
                                                    texto: texto,
                                                            concluida: false
                                                                };

                                                                    tarefas.push(tarefa);
                                                                        renderizarTarefas();
                                                                            entrada.value = '';
                                                                                entrada.focus();
                                                                                });

                                                                                // Alternar status concluída
                                                                                function alternarConcluida(id) {
                                                                                    const tarefa = tarefas.find(t => t.id === id);
                                                                                        tarefa.concluida = !tarefa.concluida;
                                                                                            renderizarTarefas();
                                                                                            }

                                                                                            // Excluir tarefa
                                                                                            function excluirTarefa(id) {
                                                                                                tarefas = tarefas.filter(t => t.id !== id);
                                                                                                    renderizarTarefas();
                                                                                                    }

                                                                                                    // Limpar concluídas
                                                                                                    btnLimpar.addEventListener('click', function() {
                                                                                                        tarefas = tarefas.filter(t => !t.concluida);
                                                                                                            renderizarTarefas();
                                                                                                            });

                                                                                                            // Mostrar tarefas na tela
                                                                                                            function renderizarTarefas() {
                                                                                                                lista.innerHTML = '';

                                                                                                                    tarefas.forEach(tarefa => {
                                                                                                                            const li = document.createElement('li');
                                                                                                                                    if (tarefa.concluida) li.classList.add('concluida');

                                                                                                                                            li.innerHTML = `
                                                                                                                                                        <span>${tarefa.texto}</span>
                                                                                                                                                                    <div class="botoesTarefa">
                                                                                                                                                                                    <button class="concluir">✓</button>
                                                                                                                                                                                                    <button class="excluir">✕</button>
                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                        `;

                                                                                                                                                                                                                                // Botão concluir
                                                                                                                                                                                                                                        li.querySelector('.concluir').addEventListener('click', () => alternarConcluida(tarefa.id));
                                                                                                                                                                                                                                                
                                                                                                                                                                                                                                                        // Botão excluir
                                                                                                                                                                                                                                                                li.querySelector('.excluir').addEventListener('click', () => excluirTarefa(tarefa.id));

                                                                                                                                                                                                                                                                        lista.appendChild(li);
                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                atualizarTotal();
                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                // Atualizar contador
                                                                                                                                                                                                                                                                                function atualizarTotal() {
                                                                                                                                                                                                                                                                                    total.textContent = `Total: ${tarefas.length} tarefa(s)`;
                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                    // Permitir tecla Enter para adicionar
                                                                                                                                                                                                                                                                                    entrada.addEventListener('keypress', function(e) {
                                                                                                                                                                                                                                                                                        if (e.key === 'Enter') btnAdicionar.click();
                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                        