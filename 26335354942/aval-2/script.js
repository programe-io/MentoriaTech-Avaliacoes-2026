
let tarefas = [];
let proximoCodigo = 1;

// Cadastrar uma nova tarefa
function cadastrarTarefa() {
  const titulo = document.getElementById("titulo").value.trim();
  const prioridade = Number(document.getElementById("prioridade").value);

  if (titulo.length < 5) {
    alert("O título deve ter pelo menos 5 caracteres!");
    return;
  }

  if (![1, 2, 3].includes(prioridade)) {
    alert("A prioridade deve ser entre 1 e 3!");
    return;
  }

  const tarefa = {
    codigo: proximoCodigo++,
    titulo: titulo,
    prioridade: prioridade,
    concluida: false
  };

  tarefas.push(tarefa);

  document.getElementById("titulo").value = "";

  listarTarefas();

  alert("Tarefa cadastrada com sucesso!");
}

// Listar todas as tarefas
function listarTarefas() {
  const lista = document.getElementById("listaTarefas");

  lista.innerHTML = "";

  if (tarefas.length === 0) {
    lista.innerHTML = '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
    return;
  }

  tarefas.forEach(tarefa => {
    const elemento = document.createElement("div");

    elemento.className = "tarefa" +
      (tarefa.concluida ? " concluida" : "");

    const nome = document.createElement("div");

    const titulo = document.createElement("div");
    titulo.className = "nome";
    titulo.textContent = tarefa.titulo;

    const info = document.createElement("div");
    info.className = "info";

    const prioridades = {
      1: "Alta",
      2: "Média",
      3: "Baixa"
    };

    info.textContent =
      `Código: ${tarefa.codigo} | Prioridade: ${prioridades[tarefa.prioridade]} | Status: ${
        tarefa.concluida ? "Concluída" : "Pendente"
      }`;

    nome.appendChild(titulo);
    nome.appendChild(info);

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoConcluir = document.createElement("button");
    botaoConcluir.className = "concluir";
    botaoConcluir.textContent = tarefa.concluida
      ? "Concluída"
      : "Concluir";

    botaoConcluir.disabled = tarefa.concluida;

    botaoConcluir.onclick = () => concluirTarefa(tarefa.codigo);

    const botaoPrioridade = document.createElement("button");
    botaoPrioridade.className = "alterar";
    botaoPrioridade.textContent = "Alterar prioridade";

    botaoPrioridade.onclick = () => alterarPrioridade(tarefa.codigo);

    acoes.appendChild(botaoConcluir);
    acoes.appendChild(botaoPrioridade);

    elemento.appendChild(nome);
    elemento.appendChild(acoes);

    lista.appendChild(elemento);
  });
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);

  if (tarefa) {
    tarefa.concluida = true;
    listarTarefas();
  }
}

// Alterar prioridade
function alterarPrioridade(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);

  if (!tarefa) return;

  const novaPrioridade = prompt(
    "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
  );

  if (novaPrioridade === null) return;

  const valor = Number(novaPrioridade);

  if (![1, 2, 3].includes(valor)) {
    alert("Prioridade inválida! Digite 1, 2 ou 3.");
    return;
  }

  tarefa.prioridade = valor;

  listarTarefas();

  alert("Prioridade alterada com sucesso!");
}
