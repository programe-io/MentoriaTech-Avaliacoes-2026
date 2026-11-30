
// Array principal que armazena as tarefas.
let tarefas = [];
let proximoCodigo = 1;

// Carrega os dados salvos no navegador.
function carregarTarefas() {
  try {
    const dadosSalvos = localStorage.getItem("gerenciadorTarefas");

    if (dadosSalvos) {
      const dados = JSON.parse(dadosSalvos);

      if (Array.isArray(dados.tarefas)) {
        tarefas = dados.tarefas;
      }

      if (Number.isInteger(dados.proximoCodigo) && dados.proximoCodigo > 0) {
        proximoCodigo = dados.proximoCodigo;
      }
    }
  } catch (erro) {
    console.error("Não foi possível carregar os dados:", erro);
  }
}

// Salva as tarefas no navegador.
function salvarTarefas() {
  localStorage.setItem("gerenciadorTarefas", JSON.stringify({
    tarefas,
    proximoCodigo
  }));
}

// Valida o título e a prioridade.
function validarDadosDaTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    throw new Error("O título deve possuir no mínimo 5 caracteres.");
  }

  const prioridadeNumero = Number(prioridade);

  if (!Number.isInteger(prioridadeNumero) ||
      prioridadeNumero < 1 || prioridadeNumero > 3) {
    throw new Error("A prioridade deve ser 1, 2 ou 3.");
  }

  return true;
}

// Cadastra uma nova tarefa.
function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  const novaTarefa = {
    codigo: proximoCodigo,
    titulo: titulo.trim(),
    prioridade: Number(prioridade),
    status: false
  };

  tarefas.push(novaTarefa);
  proximoCodigo++;

  salvarTarefas();
  listarTarefas();
  atualizarResumo();

  return novaTarefa;
}

// Lista todas as tarefas cadastradas.
function listarTarefas() {
  const lista = document.getElementById("listaTarefas");
  lista.innerHTML = "";

  if (tarefas.length === 0) {
    lista.innerHTML = `
      <div class="estado-vazio">
        <div class="icone-vazio">✓</div>
        <h3>Nenhuma tarefa cadastrada</h3>
        <p>Adicione sua primeira tarefa usando o formulário acima.</p>
      </div>`;

    return tarefas;
  }

  tarefas.forEach((tarefa) => {
    const prioridadeTexto = {
      1: "Alta",
      2: "Média",
      3: "Baixa"
    }[tarefa.prioridade];

    const artigo = document.createElement("article");
    artigo.className = `tarefa ${tarefa.status ? "concluida" : ""}`;

    const informacoes = document.createElement("div");
    informacoes.className = "info-tarefa";

    const meta = document.createElement("div");
    meta.className = "linha-meta";

    const codigo = document.createElement("span");
    codigo.className = "codigo";
    codigo.textContent = `Tarefa #${tarefa.codigo}`;

    const prioridade = document.createElement("span");
    prioridade.className = `prioridade prioridade-${tarefa.prioridade === 1 ? "alta" : tarefa.prioridade === 2 ? "media" : "baixa"}`;
    prioridade.textContent = `Prioridade ${tarefa.prioridade} · ${prioridadeTexto}`;

    const status = document.createElement("span");
    status.className = `status ${tarefa.status ? "status-concluida" : "status-pendente"}`;
    status.textContent = tarefa.status ? "Concluída" : "Pendente";

    meta.append(codigo, prioridade, status);

    const nome = document.createElement("p");
    nome.className = "nome-tarefa";
    nome.textContent = tarefa.titulo;

    informacoes.append(meta, nome);

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const seletor = document.createElement("select");
    seletor.setAttribute("aria-label", `Nova prioridade da tarefa ${tarefa.codigo}`);

    seletor.innerHTML = `
      <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>Alta</option>
      <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>Média</option>
      <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>Baixa</option>`;

    seletor.addEventListener("change", () => {
      try {
        alterarPrioridade(tarefa.codigo, Number(seletor.value));
        mostrarMensagem("Prioridade atualizada com sucesso!", "sucesso");
      } catch (erro) {
        mostrarMensagem(erro.message, "erro");
        listarTarefas();
      }
    });

    const botaoConcluir = document.createElement("button");
    botaoConcluir.type = "button";
    botaoConcluir.className = `botao botao-acao botao-concluir ${tarefa.status ? "botao-desabilitado" : ""}`;
    botaoConcluir.textContent = tarefa.status ? "Concluída" : "Concluir";
    botaoConcluir.disabled = tarefa.status;

    botaoConcluir.addEventListener("click", () => {
      try {
        concluirTarefa(tarefa.codigo);
        mostrarMensagem("Tarefa marcada como concluída!", "sucesso");
      } catch (erro) {
        mostrarMensagem(erro.message, "erro");
      }
    });

    acoes.append(seletor, botaoConcluir);
    artigo.append(informacoes, acoes);
    lista.appendChild(artigo);
  });

  return tarefas;
}

// Busca uma tarefa pelo código usando find().
function buscarTarefa(codigo) {
  const codigoNumero = Number(codigo);

  const tarefaEncontrada = tarefas.find(
    (tarefa) => tarefa.codigo === codigoNumero
  );

  if (!tarefaEncontrada) {
    throw new Error("Nenhuma tarefa foi encontrada com esse código.");
  }

  return tarefaEncontrada;
}

// Marca uma tarefa como concluída.
function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (tarefa.status) {
    throw new Error("Essa tarefa já está concluída.");
  }

  tarefa.status = true;

  salvarTarefas();
  listarTarefas();
  atualizarResumo();

  return tarefa;
}

// Altera a prioridade de uma tarefa.
function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);

  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioridade = Number(novaPrioridade);

  salvarTarefas();
  listarTarefas();
  atualizarResumo();

  return tarefa;
}

// Atualiza os números do resumo.
function atualizarResumo() {
  document.getElementById("totalTarefas").textContent = tarefas.length;

  document.getElementById("totalPendentes").textContent =
    tarefas.filter(tarefa => !tarefa.status).length;

  document.getElementById("totalConcluidas").textContent =
    tarefas.filter(tarefa => tarefa.status).length;
}

// Exibe mensagens de sucesso ou erro.
function mostrarMensagem(texto, tipo) {
  const mensagem = document.getElementById("mensagem");

  mensagem.textContent = texto;
  mensagem.className = `mensagem ${tipo}`;
}

// Evento do formulário de cadastro.
document.getElementById("formTarefa").addEventListener("submit", (evento) => {
  evento.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const prioridade = Number(
    document.getElementById("prioridade").value
  );

  try {
    cadastrarTarefa(titulo, prioridade);

    document.getElementById("formTarefa").reset();
    document.getElementById("prioridade").value = "2";

    mostrarMensagem("Tarefa cadastrada com sucesso!", "sucesso");
    document.getElementById("titulo").focus();

  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});

// Evento do botão de busca.
document.getElementById("botaoBuscar").addEventListener("click", () => {
  const codigo = document.getElementById("codigoBusca").value;
  const resultado = document.getElementById("resultadoBusca");

  if (!codigo) {
    resultado.textContent = "Digite um código para realizar a busca.";
    return;
  }

  try {
    const tarefa = buscarTarefa(codigo);

    resultado.textContent =
      `Encontrada: #${tarefa.codigo} — ${tarefa.titulo} (${tarefa.status ? "Concluída" : "Pendente"}).`;

  } catch (erro) {
    resultado.textContent = erro.message;
  }
});

// Permite pesquisar apertando Enter.
document.getElementById("codigoBusca").addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    document.getElementById("botaoBuscar").click();
  }
});

// Inicializa o sistema.
carregarTarefas();
listarTarefas();
atualizarResumo();
