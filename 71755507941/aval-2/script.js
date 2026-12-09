let tarefas = [];

function cadastrar(titulo, prioridade) {
    if (titulo.length < 5 || prioridade < 1 || prioridade > 3) {
        console.log("Dados inválidos");
        return;
    }

    tarefas.push({
        codigo: tarefas.length + 1,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    });
}

function listar() {
    console.log(tarefas);
}

function concluir(codigo) {
    let t = tarefas.find(t => t.codigo === codigo);
    if (t) t.concluida = true;
}

function alterar( codigo, prioridade) {
    let t = tarefas.find(t => t.codigo === codigo);
    if (t && prioridade >= 1 && prioridade <= 3) {
        t.prioridade = prioridade;
    }
}

cadastrar("Estudar JavaScript", 1)
listar();
concluir(1);
alterar(1, 2);