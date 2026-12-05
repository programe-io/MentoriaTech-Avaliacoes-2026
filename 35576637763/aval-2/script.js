// Seleção de elementos
const form = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('input-titulo');
const listaTarefas = document.getElementById('lista-tarefas');
const inputBusca = document.getElementById('input-busca');
const botoesFiltro = document.querySelectorAll('.filtro-btn');

// Elementos de resumo e progresso
const totalEl = document.getElementById('total-tarefas');
const pendentesEl = document.getElementById('pendentes-tarefas');
const concluidasEl = document.getElementById('concluidas-tarefas');
const barraProgresso = document.getElementById('barra-progresso');

// Estado da aplicação
let tarefas = JSON.parse(localStorage.getItem('minhas_tarefas')) || [];
let filtroAtual = 'todas';
let termoBusca = '';
let contadorCodigo = tarefas.length > 0 ? Math.max(...tarefas.map(t => t.id)) + 1 : 1;

// --- Funções Principais ---

function salvarNoLocalStorage() {
    localStorage.setItem('minhas_tarefas', JSON.stringify(tarefas));
    }

    function adicionarTarefa(e) {
        e.preventDefault();
            
                const titulo = inputTitulo.value.trim();
                    if (!titulo) return;

                        const novaTarefa = {
                                id: contadorCodigo++,
                                        titulo: titulo,
                                                concluida: false
                                                    };

                                                        tarefas.push(novaTarefa);
                                                            salvarNoLocalStorage();
                                                                
                                                                    inputTitulo.value = '';
                                                                        render();
                                                                        }

                                                                        function alternarConclusao(id) {
                                                                            const tarefa = tarefas.find(t => t.id === id);
                                                                                if (tarefa) {
                                                                                        tarefa.concluida = !tarefa.concluida;
                                                                                                salvarNoLocalStorage();
                                                                                                        render();
                                                                                                            }
                                                                                                            }

                                                                                                            function removerTarefa(id) {
                                                                                                                tarefas = tarefas.filter(t => t.id !== id);
                                                                                                                    salvarNoLocalStorage();
                                                                                                                        render();
                                                                                                                        }

                                                                                                                        function atualizarResumo() {
                                                                                                                            const total = tarefas.length;
                                                                                                                                const concluidas = tarefas.filter(t => t.concluida).length;
                                                                                                                                    const pendentes = total - concluidas;

                                                                                                                                        totalEl.textContent = total;
                                                                                                                                            pendentesEl.textContent = pendentes;
                                                                                                                                                concluidasEl.textContent = concluidas;

                                                                                                                                                    // Cálculo do progresso
                                                                                                                                                        const porcentagem = total === 0 ? 0 : Math.round((concluidas / total) * 100);
                                                                                                                                                            barraProgresso.style.width = `${porcentagem}%`;
                                                                                                                                                            }

                                                                                                                                                            function render() {
                                                                                                                                                                listaTarefas.innerHTML = '';
                                                                                                                                                                    
                                                                                                                                                                        // Aplicando filtros
                                                                                                                                                                            let tarefasFiltradas = tarefas;

                                                                                                                                                                                if (filtroAtual === 'pendentes') {
                                                                                                                                                                                        tarefasFiltradas = tarefasFiltradas.filter(t => !t.concluida);
                                                                                                                                                                                            } else if (filtroAtual === 'concluidas') {
                                                                                                                                                                                                    tarefasFiltradas = tarefasFiltradas.filter(t => t.concluida);
                                                                                                                                                                                                        }

                                                                                                                                                                                                            // Aplicando busca
                                                                                                                                                                                                                if (termoBusca) {
                                                                                                                                                                                                                        tarefasFiltradas = tarefasFiltradas.filter(t => 
                                                                                                                                                                                                                                    t.titulo.toLowerCase().includes(termoBusca.toLowerCase())
                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                    // Renderizando cada item
                                                                                                                                                                                                                                                        tarefasFiltradas.forEach(tarefa => {
                                                                                                                                                                                                                                                                const li = document.createElement('li');
                                                                                                                                                                                                                                                                        if (tarefa.concluida) li.classList.add('concluida');

                                                                                                                                                                                                                                                                                const span = document.createElement('span');
                                                                                                                                                                                                                                                                                        span.textContent = tarefa.titulo;

                                                                                                                                                                                                                                                                                                const btnRemover = document.createElement('button');
                                                                                                                                                                                                                                                                                                        btnRemover.textContent = 'X';
                                                                                                                                                                                                                                                                                                                btnRemover.classList.add('btn-remover');
                                                                                                                                                                                                                                                                                                                        
                                                                                                                                                                                                                                                                                                                                // Evento para concluir/reabrir
                                                                                                                                                                                                                                                                                                                                        span.addEventListener('click', () => alternarConclusao(tarefa.id));
                                                                                                                                                                                                                                                                                                                                                // Evento para remover
                                                                                                                                                                                                                                                                                                                                                        btnRemover.addEventListener('click', (e) => {
                                                                                                                                                                                                                                                                                                                                                                    e.stopPropagation(); // Evita disparar o evento do span
                                                                                                                                                                                                                                                                                                                                                                                removerTarefa(tarefa.id);
                                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                                                li.appendChild(span);
                                                                                                                                                                                                                                                                                                                                                                                                        li.appendChild(btnRemover);
                                                                                                                                                                                                                                                                                                                                                                                                                listaTarefas.appendChild(li);
                                                                                                                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                                                                                                                        atualizarResumo();
                                                                                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                                                                                        // --- Eventos ---

                                                                                                                                                                                                                                                                                                                                                                                                                        form.addEventListener('submit', adicionarTarefa);

                                                                                                                                                                                                                                                                                                                                                                                                                        inputBusca.addEventListener('input', (e) => {
                                                                                                                                                                                                                                                                                                                                                                                                                            termoBusca = e.target.value;
                                                                                                                                                                                                                                                                                                                                                                                                                                render();
                                                                                                                                                                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                                                                                                                                                                botoesFiltro.forEach(btn => {
                                                                                                                                                                                                                                                                                                                                                                                                                                    btn.addEventListener('click', (e) => {
                                                                                                                                                                                                                                                                                                                                                                                                                                            botoesFiltro.forEach(b => b.classList.remove('ativo'));
                                                                                                                                                                                                                                                                                                                                                                                                                                                    e.target.classList.add('ativo');
                                                                                                                                                                                                                                                                                                                                                                                                                                                            filtroAtual = e.target.dataset.filtro;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    render();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                                                                                                                        // Inicialização
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        render();