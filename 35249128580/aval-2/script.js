// Armazena as tarefas em um array
let tarefas = [];

// Gerador de código — NÃO usa tarefas.length + 1 (evita códigos repetidos ao excluir!)
let geradorDeCodigo = 0;

// Valida os dados da tarefa
function validarDadosDaTarefa(titulo, prioridade) {
    if (titulo.length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres!");
    }
    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve ser 1, 2 ou 3!");
    }
}

// Cadastra uma nova tarefa
function cadastrarTarefa(titulo, prioridade) {
    try {
        validarDadosDaTarefa(titulo, prioridade);
        
        geradorDeCodigo++; // pós-incremento
        const novaTarefa = {
            codigo: geradorDeCodigo,
            titulo: titulo,
            prioridade: prioridade,
            concluida: false
        };
        
        tarefas.push(novaTarefa);
        listarTarefas();
        return true;
    } catch (erro) {
        alert(erro.message);
        return false;
    }
}

// Busca tarefa pelo código usando find()
function buscarTarefa(codigo) {
    return tarefas.find(tarefa => tarefa.codigo === codigo);
}

// Altera a prioridade de uma tarefa
function alterarPrioridade(tarefa, novaPrioridade) {
    try {
        // Reutiliza a validação, passando o título existente
        validarDadosDaTarefa(tarefa.titulo, novaPrioridade);
        tarefa.prioridade = novaPrioridade;
        listarTarefas();
        return true;
    } catch (erro) {
        alert(erro.message);
        return false;
    }
}

// Marca tarefa como concluída
function concluirTarefaPorCodigo(codigo) {
    const tarefa = buscarTarefa(codigo);
    if (tarefa) {
        tarefa.concluida = true;
        listarTarefas();
        return true;
    }
    return false;
}

// Exclui tarefa
function excluirTarefaPorCodigo(codigo) {
    const indice = tarefas.findIndex(t => t.codigo === codigo);
    if (indice !== -1) {
        tarefas.splice(indice, 1);
        listarTarefas();
        return true;
    }
    return false;
}

// Retorna a lista formatada (console.log mostra o resultado)
function listarTarefas() {
    let saida = [];
    
    if (tarefas.length === 0) {
        saida.push("Nenhuma tarefa cadastrada.");
    } else {
        for (let i = 0; i < tarefas.length; i++) {
            const t = tarefas[i];
            const status = t.concluida ? "✅ Concluída" : "⏳ Pendente";
            const nivel = t.prioridade === 1 ? "Baixa" : t.prioridade === 2 ? "Média" : "Alta";
            saida.push(`Código: ${t.codigo} | ${t.titulo} | Prioridade: ${nivel} | ${status}`);
        }
    }
    
    console.log(listarTarefas.name, saida);
    return saida;
}

// ========== INTERFACE ==========

let codigoEmEdicao = null;

// Cadastro
document.getElementById("formCadastro").addEventListener("submit", function(e) {
    e.preventDefault();
    const titulo = document.getElementById("titulo").value;
    const prioridade = parseInt(document.getElementById("prioridade").value);
    
    if (cadastrarTarefa(titulo, prioridade)) {
        this.reset();
    }
});

// Buscar
function buscarTarefaPorCodigo() {
    const codigo = parseInt(document.getElementById("codigoBusca").value);
    const resultado = document.getElementById("resultadoBusca");
    
    const tarefa = buscarTarefa(codigo);
    
    if (tarefa) {
        codigoEmEdicao = codigo;
        const nivel = tarefa.prioridade === 1 ? "Baixa" : tarefa.prioridade === 2 ? "Média" : "Alta";
        const status = tarefa.concluida ? "✅ Concluída" : "⏳ Pendente";
        
        resultado.innerHTML = `<p class="sucesso">✅ Tarefa encontrada!</p>`;
        document.getElementById("dadosTarefa").innerHTML = `
            <p><strong>Título:</strong> ${tarefa.titulo}</p>
            <p><strong>Prioridade:</strong> ${nivel}</p>
            <p><strong>Status:</strong> ${status}</p>
        `;
        document.getElementById("editarCodigo").textContent = codigo;
        document.getElementById("editarSection").style.display = "block";
    } else {
        resultado.innerHTML = `<p class="erro">❌ Tarefa não encontrada!</p>`;
        document.getElementById("editarSection").style.display = "none";
        codigoEmEdicao = null;
    }
    atualizarListaVisual();
}

// Alterar prioridade
document.getElementById("formEditar").addEventListener("submit", function(e) {
    e.preventDefault();
    if (!codigoEmEdicao) return;
    
    const tarefa = buscarTarefa(codigoEmEdicao);
    const novaPrioridade = parseInt(document.getElementById("novaPrioridade").value);
    
    if (alterarPrioridade(tarefa, novaPrioridade)) {
        buscarTarefaPorCodigo(); // Atualiza os dados na tela
        document.getElementById("novaPrioridade").value = "";
    }
});

// Concluir tarefa
function concluirTarefa() {
    if (!codigoEmEdicao) return;
    concluirTarefaPorCodigo(codigoEmEdicao);
    buscarTarefaPorCodigo();
}

// Excluir tarefa
function excluirTarefa() {
    if (!codigoEmEdicao) return;
    if (confirm("Tem certeza que deseja excluir esta tarefa?")) {
        excluirTarefaPorCodigo(codigoEmEdicao);
        document.getElementById("resultadoBusca").innerHTML = `<p class="sucesso">✅ Tarefa excluída!</p>`;
        document.getElementById("editarSection").style.display = "none";
        codigoEmEdicao = null;
        document.getElementById("codigoBusca").value = "";
    }
}

// Atualiza a lista visual na tela
function atualizarListaVisual() {
    const lista = document.getElementById("listaTarefas");
    const total = document.getElementById("totalTarefas");
    
    const dados = listarTarefas(); // Chama a função que retorna os dados
    console.log("Tarefas atuais:", dados); // console.log mostra o retorno
    
    total.textContent = tarefas.length;
    
    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }
    
    lista.innerHTML = tarefas.map(t => {
        const nivel = t.prioridade === 1 ? "Baixa" : t.prioridade === 2 ? "Média" : "Alta";
        const classePrioridade = t.prioridade === 1 ? "prioridade-baixa" : t.prioridade === 2 ? "prioridade-media" : "prioridade-alta";
        const classeConcluida = t.concluida ? "concluida" : "";
        const status = t.concluida ? "✅ Concluída" : "⏳ Pendente";
        
        return `
            <div class="tarefa-item ${classePrioridade} ${classeConcluida}">
                <strong>#${t.codigo} — ${t.titulo}</strong><br>
                Prioridade: ${nivel} | Status: ${status}
            </div>
        `;
    }).join("");
}

// Inicializar
atualizarListaVisual();i