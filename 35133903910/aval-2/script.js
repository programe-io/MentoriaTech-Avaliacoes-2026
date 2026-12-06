// Variáveis globais
let geradorDeCodigo = 1;
let tarefas = [];

// ==========================================
// Validar dados da tarefa
// ==========================================
function validarDadosDaTarefa(titulo, prioridade) {
    if (titulo.length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres!");
    }
    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve ser entre 1 e 3!");
    }
}

// ==========================================
// Cadastrar tarefa
// ==========================================
function cadastrarTarefa() {
    const titulo = document.getElementById("titulo").value;
    const prioridade = parseInt(document.getElementById("prioridade").value);
    const msg = document.getElementById("mensagem");

    try {
        validarDadosDaTarefa(titulo, prioridade);
        
        const novaTarefa = {
            codigo: geradorDeCodigo++,
            titulo: titulo,
            prioridade: prioridade,
            status: false
        };

        tarefas.push(novaTarefa);
        msg.className = "sucesso";
        msg.textContent = "✅ Tarefa cadastrada com sucesso!";
        
        // Limpar campos
        document.getElementById("titulo").value = "";
        document.getElementById("prioridade").value = "";
        
        listarTarefas();
    } catch (erro) {
        msg.className = "erro";
        msg.textContent = "❌ " + erro.message;
    }
}

// ==========================================
// Buscar tarefa pelo código
// ==========================================
function buscarTarefa(codigo) {
    return tarefas.find(tarefa => tarefa.codigo === codigo);
}

// ==========================================
// Alterar prioridade
// ==========================================
function alterarPrioridade() {
    const codigo = parseInt(document.getElementById("codigoAlt").value);
    const novaPrioridade = parseInt(document.getElementById("novaPrioridade").value);
    const tarefa = buscarTarefa(codigo);
    const msg = document.getElementById("mensagem");

    if (!tarefa) {
        msg.className = "erro";
        msg.textContent = "❌ Tarefa não encontrada!";
        return;
    }

    try {
        validarDadosDaTarefa(tarefa.titulo, novaPrioridade);
        tarefa.prioridade = novaPrioridade;
        msg.className = "sucesso";
        msg.textContent = "✅ Prioridade alterada!";
        
        // Limpar campos
        document.getElementById("codigoAlt").value = "";
        document.getElementById("novaPrioridade").value = "";
        
        listarTarefas();
    } catch (erro) {
        msg.className = "erro";
        msg.textContent = "❌ " + erro.message;
    }
}

// ==========================================
// Concluir tarefa
// ==========================================
function concluirTarefa() {
    const codigo = parseInt(document.getElementById("codigoConcluir").value);
    const tarefa = buscarTarefa(codigo);
    const msg = document.getElementById("mensagem");

    if (!tarefa) {
        msg.className = "erro";
        msg.textContent = "❌ Tarefa não encontrada!";
        return;
    }

    tarefa.status = true;
    msg.className = "sucesso";
    msg.textContent = "✅ Tarefa concluída!";
    
    document.getElementById("codigoConcluir").value = "";
    listarTarefas();
}

// ==========================================
// Listar tarefas
// ==========================================
function listarTarefas() {
    const lista = document.getElementById("tarefas");

    if (tarefas.length === 0) {
        lista.innerHTML = '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
        return;
    }

    let html = "";
    tarefas.forEach(tarefa => {
        const statusTexto = tarefa.status ? "✅ Concluída" : "⏳ Pendente";
        const classe = tarefa.status ? "tarefa concluida" : "tarefa";
        
        html += `
            <div class="${classe}">
                <strong>Código:</strong> ${tarefa.codigo} | 
                <strong>Título:</strong> ${tarefa.titulo} | 
                <strong>Prioridade:</strong> ${tarefa.prioridade} | 
                <strong>Status:</strong> ${statusTexto}
            </div>
        `;
    });

    lista.innerHTML = html;
}