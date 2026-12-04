
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let filtroAtual = "Todas";

const form = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");
const pesquisa = document.getElementById("pesquisa");

function salvarDados() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// ATUALIZAR DASHBOARD E LISTA

function atualizarSistema() {

    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtradas = tarefas.filter(t => {

        const correspondePesquisa =
            t.titulo.toLowerCase().includes(termo) ||
            t.descricao.toLowerCase().includes(termo);

        const correspondeFiltro =
            filtroAtual === "Todas" ||
            t.status === filtroAtual;

        return correspondePesquisa && correspondeFiltro;
    });

    filtradas.forEach(t => {

        const linha = document.createElement("tr");

        const criarCelula = (valor) => {
            const td = document.createElement("td");
            td.textContent = valor;
            return td;
        };

        linha.appendChild(criarCelula(t.titulo));

        const prioridade = document.createElement("td");
        const etiquetaPrioridade = document.createElement("span");

        etiquetaPrioridade.className =
            `prioridade ${t.prioridade.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`;

        etiquetaPrioridade.textContent = t.prioridade;

        prioridade.appendChild(etiquetaPrioridade);
        linha.appendChild(prioridade);

        linha.appendChild(criarCelula(
            t.prazo.split("-").reverse().join("/")
        ));

        const status = document.createElement("td");
        const etiquetaStatus = document.createElement("span");

        etiquetaStatus.className =
            "status " + t.status.toLowerCase()
            .replace(" ", "-")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        etiquetaStatus.textContent = t.status;

        status.appendChild(etiquetaStatus);
        linha.appendChild(status);

        const acoes = document.createElement("td");
        acoes.className = "acoes";

        const editar = document.createElement("button");
        editar.className = "editar";
        editar.textContent = "Editar";
        editar.addEventListener("click", () => editarTarefa(t.id));

        const concluir = document.createElement("button");
        concluir.className = "concluir";
        concluir.textContent = t.status === "Concluída"
            ? "Reabrir"
            : "Concluir";

        concluir.addEventListener("click", () =>
            alternarStatus(t.id)
        );

        const excluir = document.createElement("button");
        excluir.className = "excluir";
        excluir.textContent = "Excluir";
        excluir.addEventListener("click", () => excluirTarefa(t.id));

        acoes.append(editar, concluir, excluir);
        linha.appendChild(acoes);

        lista.appendChild(linha);
    });

    // INDICADORES

    document.getElementById("total").textContent =
        tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => t.status === "Pendente").length;

    document.getElementById("andamento").textContent =
        tarefas.filter(t => t.status === "Em andamento").length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.status === "Concluída").length;
}

// CADASTRAR E EDITAR TAREFAS

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("btnSalvar").dataset.id;

    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const prioridade = document.getElementById("prioridade").value;
    const prazo = document.getElementById("prazo").value;

    if (!titulo || !prioridade || !prazo) {
        alert("Preencha todos os campos obrigatórios.");
        return;
    }

    const dataPrazo = new Date(prazo + "T00:00:00");

    if (isNaN(dataPrazo.getTime())) {
        alert("Informe um prazo válido.");
        return;
    }

    if (id) {

        const tarefa = tarefas.find(t => t.id === Number(id));

        if (tarefa) {
            tarefa.titulo = titulo;
            tarefa.descricao = descricao;
            tarefa.prioridade = prioridade;
            tarefa.prazo = prazo;
        }

    } else {

        tarefas.push({
            id: Date.now(),
            titulo,
            descricao,
            prioridade,
            prazo,
            status: "Pendente"
        });

    }

    salvarDados();
    atualizarSistema();
    form.reset();

    delete document.getElementById("btnSalvar").dataset.id;

    document.getElementById("btnSalvar").textContent =
        "Adicionar Tarefa";
});

// EDITAR TAREFA

function editarTarefa(id) {

    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) return;

    document.getElementById("titulo").value = tarefa.titulo;
    document.getElementById("descricao").value = tarefa.descricao;
    document.getElementById("prioridade").value = tarefa.prioridade;
    document.getElementById("prazo").value = tarefa.prazo;

    document.getElementById("btnSalvar").dataset.id = tarefa.id;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    document.getElementById("cadastro").scrollIntoView({
        behavior: "smooth"
    });
}

// CONCLUIR OU REABRIR TAREFA

function alternarStatus(id) {

    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) return;

    if (tarefa.status === "Pendente") {
        tarefa.status = "Em andamento";
    } else if (tarefa.status === "Em andamento") {
        tarefa.status = "Concluída";
    } else {
        tarefa.status = "Pendente";
    }

    salvarDados();
    atualizarSistema();
}

// EXCLUIR TAREFA

function excluirTarefa(id) {

    if (confirm("Deseja realmente excluir esta tarefa?")) {

        tarefas = tarefas.filter(t => t.id !== id);

        salvarDados();
        atualizarSistema();
    }
}

// PESQUISAR TAREFAS

pesquisa.addEventListener("input", atualizarSistema);

// FILTRAR TAREFAS

document.querySelectorAll(".filtro").forEach(botao => {

    botao.addEventListener("click", function() {

        document.querySelector(".filtro.ativo")
            ?.classList.remove("ativo");

        this.classList.add("ativo");

        filtroAtual = this.dataset.filtro;

        atualizarSistema();
    });

});

// INICIALIZAR SISTEMA

atualizarSistema();
