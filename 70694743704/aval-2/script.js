
// ARRAY DE TAREFAS

let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];


// GERADOR DE CÓDIGO

let proximoCodigo = Number(
    localStorage.getItem("proximoCodigo")
) || 0;


// FILTRO ATUAL

let filtroAtual = "todas";


// SALVAR DADOS

function salvarDados() {

    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );

    localStorage.setItem(
        "proximoCodigo",
        proximoCodigo
    );

}


// VALIDAR DADOS DA TAREFA

function validarDadosDaTarefa(titulo, prioridade) {

    if (
        typeof titulo !== "string" ||
        titulo.trim().length < 5
    ) {

        throw new Error(
            "O título deve possuir no mínimo 5 caracteres."
        );

    }

    if (
        !Number.isInteger(prioridade) ||
        prioridade < 1 ||
        prioridade > 3
    ) {

        throw new Error(
            "A prioridade deve estar entre 1 e 3."
        );

    }

}


// CADASTRAR TAREFA

function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    const novaTarefa = {

        codigo: proximoCodigo,

        titulo: titulo.trim(),

        prioridade: prioridade,

        status: true

    };

    tarefas.push(novaTarefa);

    salvarDados();

    listarTarefas();

    alert("Tarefa cadastrada com sucesso!");

}


// LISTAR TAREFAS

function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    const pesquisa = document.getElementById(
        "pesquisa"
    ).value.toLowerCase();

    let tarefasFiltradas = tarefas.filter((tarefa) => {

        const correspondePesquisa =
            tarefa.titulo.toLowerCase().includes(pesquisa);

        const correspondeFiltro =
            filtroAtual === "todas" ||
            (filtroAtual === "pendentes" && tarefa.status) ||
            (filtroAtual === "concluidas" && !tarefa.status);

        return correspondePesquisa && correspondeFiltro;

    });

    // Ordenar por prioridade

    tarefasFiltradas.sort(
        (a, b) => a.prioridade - b.prioridade
    );

    tarefasFiltradas.forEach((tarefa) => {

        const elemento = document.createElement("div");

        elemento.className = tarefa.status
            ? "tarefa"
            : "tarefa concluida";

        let nomePrioridade = "";

        let classePrioridade = "";

        if (tarefa.prioridade === 1) {

            nomePrioridade = "Alta";
            classePrioridade = "alta";

        } else if (tarefa.prioridade === 2) {

            nomePrioridade = "Média";
            classePrioridade = "media";

        } else {

            nomePrioridade = "Baixa";
            classePrioridade = "baixa";

        }

        elemento.innerHTML = `

            <div>

                <h3>${escaparHTML(tarefa.titulo)}</h3>

                <div class="informacoes">

                    <span class="codigo">
                        Código: ${tarefa.codigo}
                    </span>

                    <span class="prioridade ${classePrioridade}">
                        Prioridade ${nomePrioridade}
                    </span>

                    <span class="status ${
                        tarefa.status ? "" : "finalizada"
                    }">

                        ${tarefa.status
                            ? "Em andamento"
                            : "Concluída"}

                    </span>

                </div>

            </div>

            <div class="acoes">

                <button
                    class="btn-concluir"
                    onclick="concluirTarefa(${tarefa.codigo})"
                    ${!tarefa.status ? "disabled" : ""}>

                    Concluir

                </button>

                <button
                    class="btn-prioridade"
                    onclick="alterarPrioridade(${tarefa.codigo})">

                    Prioridade

                </button>

                <button
                    class="btn-excluir"
                    onclick="excluirTarefa(${tarefa.codigo})">

                    Excluir

                </button>

            </div>

        `;

        lista.appendChild(elemento);

    });

    document.getElementById("mensagemVazia").style.display =
        tarefasFiltradas.length === 0 ? "block" : "none";

    atualizarDashboard();

}


// PROTEGER TEXTO INSERIDO NO HTML

function escaparHTML(texto) {

    return texto.replace(/[&<>"']/g, (caractere) => {

        const entidades = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        };

        return entidades[caractere];

    });

}


// BUSCAR TAREFA

function buscarTarefa(codigo) {

    const tarefa = tarefas.find(
        (item) => item.codigo === codigo
    );

    if (!tarefa) {

        throw new Error("Tarefa não encontrada!");

    }

    return tarefa;

}


// CONCLUIR TAREFA

function concluirTarefa(codigo) {

    try {

        const tarefa = buscarTarefa(codigo);

        if (!tarefa.status) {

            throw new Error(
                "Esta tarefa já foi concluída."
            );

        }

        tarefa.status = false;

        salvarDados();

        listarTarefas();

        alert("Tarefa concluída com sucesso!");

    } catch (erro) {

        alert(erro.message);

    }

}


// ALTERAR PRIORIDADE

function alterarPrioridade(codigo) {

    try {

        const tarefa = buscarTarefa(codigo);

        const entrada = prompt(
            "Informe a nova prioridade:\n\n1 - Alta\n2 - Média\n3 - Baixa"
        );

        if (entrada === null || entrada.trim() === "") {
            return;
        }

        const novaPrioridade = Number(entrada);

        validarDadosDaTarefa(
            tarefa.titulo,
            novaPrioridade
        );

        tarefa.prioridade = novaPrioridade;

        salvarDados();

        listarTarefas();

        alert("Prioridade alterada com sucesso!");

    } catch (erro) {

        alert(erro.message);

    }

}


// EXCLUIR TAREFA

function excluirTarefa(codigo) {

    try {

        const tarefa = buscarTarefa(codigo);

        const confirmar = confirm(
            `Deseja excluir a tarefa "${tarefa.titulo}"?`
        );

        if (!confirmar) return;

        tarefas = tarefas.filter(
            (item) => item.codigo !== codigo
        );

        salvarDados();

        listarTarefas();

        alert("Tarefa excluída com sucesso!");

    } catch (erro) {

        alert(erro.message);

    }

}


// ATUALIZAR INDICADORES

function atualizarDashboard() {

    const total = tarefas.length;

    const pendentes = tarefas.filter(
        (tarefa) => tarefa.status === true
    ).length;

    const concluidas = tarefas.filter(
        (tarefa) => tarefa.status === false
    ).length;

    document.getElementById("totalTarefas").textContent =
        total;

    document.getElementById("tarefasPendentes").textContent =
        pendentes;

    document.getElementById("tarefasConcluidas").textContent =
        concluidas;

}


// EVENTO DE CADASTRO

document.getElementById("formTarefa").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const titulo = document.getElementById(
            "titulo"
        ).value;

        const prioridade = Number(
            document.getElementById("prioridade").value
        );

        try {

            cadastrarTarefa(titulo, prioridade);

            this.reset();

        } catch (erro) {

            alert(erro.message);

        }

    }
);


// EVENTO DE PESQUISA

document.getElementById("pesquisa").addEventListener(
    "input",
    listarTarefas
);


// EVENTOS DOS FILTROS

document.querySelectorAll(".filtro").forEach((botao) => {

    botao.addEventListener("click", function() {

        document.querySelectorAll(".filtro").forEach((item) => {

            item.classList.remove("ativo");

        });

        this.classList.add("ativo");

        filtroAtual = this.dataset.filtro;

        listarTarefas();

    });

});


// INICIALIZAR SISTEMA

listarTarefas();
