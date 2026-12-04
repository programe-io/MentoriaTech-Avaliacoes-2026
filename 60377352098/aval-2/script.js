let proximoCodigo = 1;

// ========================================
// SISTEMA DE GERENCIAMENTO DE TAREFAS
// ========================================

let tarefas = [];


// ========================================
// 1. CADASTRAR TAREFA
// ========================================

function cadastrarTarefa() {
    let codigo = String(proximoCodigo).padStart(3, "0");
    let titulo = document.getElementById("titulo").value.trim();
    let prioridadeTexto = document.getElementById("prioridade").value;

    let prioridade = Number(prioridadeTexto);
    if (titulo === "" || prioridadeTexto === "")  {
        alert("Preencha todos os campos!");
        return;
    }

    if (titulo.length < 5) {
        alert("O título precisa ter pelo menos 5 caracteres!");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    let existe = tarefas.some(t => t.codigo === codigo);

    if (existe) {
        alert("Este código já está cadastrado!");
        return;
    }

    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        status: "Pendente"
    };

    tarefas.push(tarefa);proximoCodigo++;

    listarTarefas();

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

    alert("Tarefa cadastrada com sucesso!");
}


// ========================================
// 2. LISTAR TAREFAS
// ========================================

function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.textContent = "Nenhuma tarefa cadastrada.";
        return;
    }

    tarefas.forEach(function(tarefa) {

        let item = document.createElement("div");

        let titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        let nivel = ["", "Alta", "Média", "Baixa"];

      
let informacoes = document.createElement("p");

informacoes.textContent =
    "Código: " + tarefa.codigo +
    " | Prioridade: " + nivel[tarefa.prioridade] +
    " | Status: " + tarefa.status;

// Aplicar cores conforme a prioridade
if (tarefa.prioridade === 1) {
    informacoes.style.color = "#DC2626";
}

else if (tarefa.prioridade === 2) {
    informacoes.style.color = "#D97706";
}

else if (tarefa.prioridade === 3) {
    informacoes.style.color = "#16A34A";
}

item.appendChild(titulo);
item.appendChild(informacoes);


        // Botão concluir tarefa
        if (tarefa.status === "Pendente") {

            let botaoConcluir = document.createElement("button");

            botaoConcluir.textContent = "Concluir tarefa";

            botaoConcluir.onclick = function() {
                concluirTarefa(tarefa.codigo);
            };

            item.appendChild(botaoConcluir);
        }

        // Seleção de prioridade
        let seletor = document.createElement("select");

        seletor.innerHTML = `
            <option value="1">1 - Alta</option>
            <option value="2">2 - Média</option>
            <option value="3">3 - Baixa</option>
        `;

        seletor.value = tarefa.prioridade;

        item.appendChild(seletor);

        // Botão salvar prioridade
        let botaoPrioridade = document.createElement("button");

        botaoPrioridade.textContent = "Salvar prioridade";

        botaoPrioridade.onclick = function() {

            tarefa.prioridade = Number(seletor.value);

            listarTarefas();

            alert("Prioridade alterada com sucesso!");
        };

        item.appendChild(botaoPrioridade);

        item.style.padding = "15px";
        item.style.borderBottom = "1px solid #ddd";

        lista.appendChild(item);

    });
}


// ========================================
// 3. CONCLUIR TAREFA
// ========================================

function concluirTarefa(codigo) {

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.status = "Concluída";

    listarTarefas();

    alert("Tarefa concluída com sucesso!");
}


// ========================================
// 4. INICIALIZAR SISTEMA
// ========================================

let botaoCadastro = document.getElementById("btnCadastrar");

if (botaoCadastro) {
    botaoCadastro.addEventListener("click", cadastrarTarefa);
}

listarTarefas();
