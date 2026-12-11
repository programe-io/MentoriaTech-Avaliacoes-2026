
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gerenciador de Tarefas</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
        }

        body {
            background: #f1f5f9;
            padding: 25px;
            color: #1e293b;
        }

        header {
            background: #4f46e5;
            color: white;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 25px;
        }

        header h1 {
            margin-bottom: 10px;
        }

        .dashboard {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 15px;
            margin-bottom: 25px;
        }

        .card {
            background: white;
            padding: 22px;
            border-radius: 10px;
            box-shadow: 0 2px 6px #0001;
        }

        .card h3 {
            color: #64748b;
            font-size: 14px;
        }

        .card p {
            font-size: 28px;
            font-weight: bold;
            margin-top: 12px;
        }

        .container {
            background: white;
            padding: 25px;
            border-radius: 12px;
            margin-bottom: 25px;
        }

        form {
            display: grid;
            gap: 15px;
            margin-top: 20px;
        }

        input, select, textarea {
            width: 100%;
            padding: 13px;
            border: 1px solid #cbd5e1;
            border-radius: 7px;
            font-size: 15px;
        }

        textarea {
            resize: vertical;
            min-height: 80px;
        }

        button {
            padding: 12px 16px;
            border: none;
            border-radius: 7px;
            cursor: pointer;
            color: white;
            background: #4f46e5;
        }

        button:hover {
            opacity: 0.85;
        }

        .btn-excluir {
            background: #dc2626;
        }

        .btn-editar {
            background: #d97706;
        }

        .btn-concluir {
            background: #16a34a;
        }

        .btn-filtro {
            background: #64748b;
        }

        .filtros {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin: 20px 0;
        }

        .lista {
            display: grid;
            gap: 15px;
        }

        .tarefa {
            border: 1px solid #e2e8f0;
            border-left: 5px solid #4f46e5;
            padding: 18px;
            border-radius: 8px;
            display: flex;
            justify-content: space-between;
            gap: 15px;
            flex-wrap: wrap;
        }

        .tarefa h3 {
            margin-bottom: 8px;
        }

        .tarefa p {
            color: #64748b;
            margin-bottom: 8px;
        }

        .prioridade {
            font-size: 12px;
            font-weight: bold;
        }

        .alta {
            color: #dc2626;
        }

        .media {
            color: #d97706;
        }

        .baixa {
            color: #16a34a;
        }

        .concluida {
            opacity: 0.65;
            border-left-color: #16a34a;
        }

        .concluida h3 {
            text-decoration: line-through;
        }

        .acoes {
            display: flex;
            flex-wrap: wrap;
            gap: 7px;
            align-items: center;
        }

        .vencida {
            color: #dc2626 !important;
            font-weight: bold;
        }

        .vazia {
            text-align: center;
            padding: 30px;
            color: #64748b;
        }

        @media(max-width: 600px) {
            body {
                padding: 12px;
            }

            .container {
                padding: 15px;
            }

            .tarefa {
                flex-direction: column;
            }
        }
    </style>
</head>

<body>

<header>
    <h1>📋 Gerenciador de Tarefas</h1>
    <p>Organize suas atividades e acompanhe seu progresso.</p>
</header>

<section class="dashboard">

    <div class="card">
        <h3>Total de tarefas</h3>
        <p id="total">0</p>
    </div>

    <div class="card">
        <h3>Pendentes</h3>
        <p id="pendentes">0</p>
    </div>

    <div class="card">
        <h3>Concluídas</h3>
        <p id="concluidas">0</p>
    </div>

    <div class="card">
        <h3>Alta prioridade</h3>
        <p id="altaPrioridade">0</p>
    </div>

</section>

<section class="container">

    <h2 id="tituloFormulario">Adicionar nova tarefa</h2>

    <form id="formTarefa">

        <input
            type="text"
            id="titulo"
            placeholder="Nome da tarefa"
            required
        >

        <textarea
            id="descricao"
            placeholder="Descrição da tarefa"
        ></textarea>

        <label for="data">Data de vencimento:</label>

        <input
            type="date"
            id="data"
        >

        <label for="prioridade">Prioridade:</label>

        <select id="prioridade">
            <option value="baixa">Baixa</option>
            <option value="media" selected>Média</option>
            <option value="alta">Alta</option>
        </select>

        <button type="submit" id="btnSalvar">
            Adicionar tarefa
        </button>

        <button
            type="button"
            id="btnCancelar"
            class="btn-filtro"
            hidden
        >
            Cancelar edição
        </button>

    </form>

</section>

<section class="container">

    <h2>Minhas tarefas</h2>

    <input
        type="text"
        id="pesquisa"
        placeholder="Pesquisar tarefa..."
        style="margin-top: 20px;"
    >

    <div class="filtros">

        <button class="btn-filtro" data-filtro="todas">
            Todas
        </button>

        <button class="btn-filtro" data-filtro="pendentes">
            Pendentes
        </button>

        <button class="btn-filtro" data-filtro="concluidas">
            Concluídas
        </button>

    </div>

    <div class="lista" id="listaTarefas"></div>

</section>

<script>

    let tarefas = JSON.parse(
        localStorage.getItem("tarefas")
    ) || [];

    let editando = null;
    let filtroAtual = "todas";

    const form = document.getElementById("formTarefa");

    const lista = document.getElementById("listaTarefas");

    function salvarDados() {

        localStorage.setItem(
            "tarefas",
            JSON.stringify(tarefas)
        );

    }

    function atualizarDashboard() {

        document.getElementById("total").textContent =
            tarefas.length;

        document.getElementById("pendentes").textContent =
            tarefas.filter(t => !t.concluida).length;

        document.getElementById("concluidas").textContent =
            tarefas.filter(t => t.concluida).length;

        document.getElementById("altaPrioridade").textContent =
            tarefas.filter(t =>
                t.prioridade === "alta" && !t.concluida
            ).length;

    }

    function mostrarTarefas() {

        lista.innerHTML = "";

        const busca = document.getElementById("pesquisa")
            .value.toLowerCase();

        const filtradas = tarefas.filter(t => {

            const correspondeBusca =
                t.titulo.toLowerCase().includes(busca);

            const correspondeFiltro =
                filtroAtual === "todas" ||
                (filtroAtual === "pendentes" && !t.concluida) ||
                (filtroAtual === "concluidas" && t.concluida);

            return correspondeBusca && correspondeFiltro;

        });

        if (filtradas.length === 0) {

            lista.innerHTML =
                '<div class="vazia">Nenhuma tarefa encontrada.</div>';

        }

        filtradas.forEach(t => {

            const artigo = document.createElement("article");

            artigo.className = "tarefa";

            if (t.concluida) {
                artigo.classList.add("concluida");
            }

            const conteudo = document.createElement("div");

            const titulo = document.createElement("h3");
            titulo.textContent = t.titulo;

            const descricao = document.createElement("p");
            descricao.textContent = t.descricao || "Sem descrição";

            const data = document.createElement("p");

            if (t.data) {
                data.textContent = "Vencimento: " + t.data;

                if (!t.concluida && t.data < new Date().toLocaleDateString("en-CA")) {
                    data.classList.add("vencida");
                    data.textContent += " (Vencida)";
                }
            } else {
                data.textContent = "Sem data definida";
            }

            const prioridade = document.createElement("span");

            prioridade.className = "prioridade " + t.prioridade;

            prioridade.textContent =
                "Prioridade: " +
                t.prioridade.charAt(0).toUpperCase() +
                t.prioridade.slice(1);

            conteudo.append(
                titulo,
                descricao,
                data,
                prioridade
            );

            const acoes = document.createElement("div");

            acoes.className = "acoes";

            const btnConcluir = document.createElement("button");

            btnConcluir.className = "btn-concluir";

            btnConcluir.textContent =
                t.concluida ? "Reabrir" : "Concluir";

            btnConcluir.addEventListener("click", () => {
                concluirTarefa(t.id);
            });

            const btnEditar = document.createElement("button");

            btnEditar.className = "btn-editar";
            btnEditar.textContent = "Editar";

            btnEditar.addEventListener("click", () => {
                editarTarefa(t.id);
            });

            const btnExcluir = document.createElement("button");

            btnExcluir.className = "btn-excluir";
            btnExcluir.textContent = "Excluir";

            btnExcluir.addEventListener("click", () => {
                excluirTarefa(t.id);
            });

            acoes.append(
                btnConcluir,
                btnEditar,
                btnExcluir
            );

            artigo.append(conteudo, acoes);

            lista.appendChild(artigo);

        });

        atualizarDashboard();

    }

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        const titulo = document.getElementById("titulo").value.trim();

        const descricao = document.getElementById("descricao").value.trim();

        const data = document.getElementById("data").value;

        const prioridade = document.getElementById("prioridade").value;

        if (!titulo) {
            alert("Digite o nome da tarefa!");
            return;
        }

        if (editando !== null) {

            const tarefa = tarefas.find(t => t.id === editando);

            tarefa.titulo = titulo;
            tarefa.descricao = descricao;
            tarefa.data = data;
            tarefa.prioridade = prioridade;

            editando = null;

            document.getElementById("tituloFormulario").textContent =
                "Adicionar nova tarefa";

            document.getElementById("btnSalvar").textContent =
                "Adicionar tarefa";

            document.getElementById("btnCancelar").hidden = true;

        } else {

            tarefas.push({

                id: Date.now() + Math.random(),

                titulo,
                descricao,
                data,
                prioridade,

                concluida: false

            });

        }

        salvarDados();

        form.reset();

        mostrarTarefas();

    });

    function concluirTarefa(id) {

        const tarefa = tarefas.find(t => t.id === id);

        tarefa.concluida = !tarefa.concluida;

        salvarDados();

        mostrarTarefas();

    }

    function editarTarefa(id) {

        const tarefa = tarefas.find(t => t.id === id);

        document.getElementById("titulo").value = tarefa.titulo;

        document.getElementById("descricao").value = tarefa.descricao;

        document.getElementById("data").value = tarefa.data;

        document.getElementById("prioridade").value =
            tarefa.prioridade;

        editando = id;

        document.getElementById("tituloFormulario").textContent =
            "Editar tarefa";

        document.getElementById("btnSalvar").textContent =
            "Salvar alterações";

        document.getElementById("btnCancelar").hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    function excluirTarefa(id) {

        if (confirm("Deseja excluir esta tarefa?")) {

            tarefas = tarefas.filter(t => t.id !== id);

            salvarDados();

            mostrarTarefas();

        }

    }

    document.getElementById("pesquisa").addEventListener(
        "input", mostrarTarefas
    );

    document.querySelectorAll("[data-filtro]").forEach(botao => {

        botao.addEventListener("click", function() {

            filtroAtual = this.dataset.filtro;

            mostrarTarefas();

        });

    });

    document.getElementById("btnCancelar").addEventListener(
        "click", function() {

            editando = null;

            form.reset();

            document.getElementById("tituloFormulario").textContent =
                "Adicionar nova tarefa";

            document.getElementById("btnSalvar").textContent =
                "Adicionar tarefa";

            this.hidden = true;

        }
    );

    mostrarTarefas();

</script>

</body>
</html>
