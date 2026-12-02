let tarefas = [];

function adicionarTarefa() {
    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const prioridade = document.getElementById("prioridade").value;

    if (titulo === "") {
        alert("Digite o nome da tarefa!");
        return;
    \}

    const tarefa = {
        id: Date.now(),
        titulo: titulo,
        descricao: descricao,
        prioridade: prioridade,
        concluida: false
    \};

    tarefas.push(tarefa);

    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";

    mostrarTarefas();
\}

function mostrarTarefas() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    \}

    tarefas.forEach(tarefa => {
        lista.innerHTML += `
            <div class="tarefa \${tarefa.concluida ? 'concluida' : ''\}">
                <h3>\${tarefa.titulo\}</h3>
                <p>\${tarefa.descricao || "Sem descrição"\}</p>
                <p>Prioridade: \${tarefa.prioridade\}</p>
                <p>Status: \${tarefa.concluida ? "Concluída" : "Pendente"\}</p>

                <button onclick="concluirTarefa(\${tarefa.id\})">
                    \${tarefa.concluida ? "Reabrir" : "Concluir"\}
                </button>

                <button class="excluir" onclick="excluirTarefa(\${tarefa.id\})">
                    Excluir
                </button>
            </div>
        `;
    \});
\}

function concluirTarefa(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            tarefa.concluida = !tarefa.concluida;
        \}
        return tarefa;
    \});

    mostrarTarefas();
\}

function excluirTarefa(id) {
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);
    mostrarTarefas();
\}$0