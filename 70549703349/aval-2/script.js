
let tarefas = [
    {id: 1, nome: "Organizar meu quarto", categoria: "Pessoal", feito: false},
    {id: 2, nome: "Estudar por 30 minutos", categoria: "Estudos", feito: false},
    {id: 3, nome: "Beber água durante o dia", categoria: "Saúde", feito: false},
    {id: 4, nome: "Organizar meus horários", categoria: "Pessoal", feito: false}
];

let metas = [
    {id: 1, nome: "Melhorar meus estudos", feito: false},
    {id: 2, nome: "Aprender algo novo", feito: false},
    {id: 3, nome: "Ter uma rotina organizada", feito: false}
];

function mostrarData() {
    document.getElementById("data").innerText =
        new Date().toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

function adicionarTarefa() {
    const campo = document.getElementById("novaTarefa");
    const nome = campo.value.trim();

    if (!nome) {
        alert("Digite o nome da tarefa!");
        return;
    }

    tarefas.push({
        id: Date.now(),
        nome: nome,
        categoria: document.getElementById("categoria").value,
        feito: false
    });

    campo.value = "";
    atualizar();
}

function concluirTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);
    tarefa.feito = !tarefa.feito;
    atualizar();
}

function excluirTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    atualizar();
}

function adicionarMeta() {
    const campo = document.getElementById("novaMeta");
    const nome = campo.value.trim();

    if (!nome) {
        alert("Escreva sua meta!");
        return;
    }

    metas.push({
        id: Date.now(),
        nome: nome,
        feito: false
    });

    campo.value = "";
    atualizar();
}

function concluirMeta(id) {
    const meta = metas.find(m => m.id === id);
    meta.feito = !meta.feito;
    atualizar();
}

function excluirMeta(id) {
    metas = metas.filter(m => m.id !== id);
    atualizar();
}

function mostrarTarefas() {
    const lista = document.getElementById("listaTarefas");

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    lista.innerHTML = tarefas.map(t => `
        <div class="tarefa-item ${t.feito ? "concluida" : ""}">
            <div>
                <strong>${t.nome}</strong>
                <small>${t.categoria} • ${t.feito ? "Concluída" : "Pendente"}</small>
            </div>

            <div class="acoes">
                <button onclick="concluirTarefa(${t.id})">
                    ${t.feito ? "↩" : "✓"}
                </button>
                <button onclick="excluirTarefa(${t.id})">X</button>
            </div>
        </div>
    `).join("");
}

function mostrarMetas() {
    const lista = document.getElementById("listaMetas");

    if (metas.length === 0) {
        lista.innerHTML = "<p>Nenhuma meta cadastrada.</p>";
        return;
    }

    lista.innerHTML = metas.map(m => `
        <div class="meta-item">
            <span>${m.feito ? "🏆" : "🎯"} ${m.nome}</span>
            <div class="acoes">
                <button onclick="concluirMeta(${m.id})">
                    ${m.feito ? "↩" : "✓"}
                </button>
                <button onclick="excluirMeta(${m.id})">X</button>
            </div>
        </div>
    `).join("");
}

function atualizarResumo() {
    const concluidas = tarefas.filter(t => t.feito).length;
    const metasFeitas = metas.filter(m => m.feito).length;

    const porcentagem = tarefas.length > 0
        ? Math.round((concluidas / tarefas.length) * 100)
        : 0;

    document.getElementById("totalTarefas").innerText = tarefas.length;
    document.getElementById("concluidas").innerText = concluidas;
    document.getElementById("metas").innerText = metasFeitas;

    document.getElementById("porcentagem").innerText = porcentagem + "%";
    document.getElementById("barraProgresso").style.width = porcentagem + "%";

    let mensagem = "Vamos começar seu dia!";

    if (porcentagem === 100 && tarefas.length > 0) {
        mensagem = "🏆 Parabéns! Você concluiu todas as tarefas!";
    } else if (porcentagem >= 70) {
        mensagem = "🔥 Você está quase lá! Continue assim!";
    } else if (porcentagem >= 30) {
        mensagem = "👏 Muito bem! Continue avançando!";
    }

    document.getElementById("mensagem").innerText = mensagem;
}

function atualizar() {
    mostrarTarefas();
    mostrarMetas();
    atualizarResumo();
}

mostrarData();
atualizar();
