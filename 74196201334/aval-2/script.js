
let tarefas = [];

function verifyTarefa(nome,prioridade) {
  if (nome.length < 5) {
    throw new Error ('Nome da tarefa curto demais!');
  } else if (prioridade < 1 || prioridade > 3) {
    throw new Error ('Prioridade invalida!');
  }
}

function cadTarefa(nome, prioridade) {
  verifyTarefa(nome, prioridade);

  let novaTarefa = {
    'código': tarefas.length + 1,
    'tarefa': nome,
    'prioridade': prioridade,
    'status': true
  }
  tarefas.push(novaTarefa);
}

function buscarTarefa(codigo) {
  const tarefaBuscada = tarefas.find (t => t.código == codigo);
  if (!tarefaBuscada) {
    throw new Error ('Tarefa não encontrada!')
  }
  return tarefaBuscada
}

function concluirTarefa(codigo) {
  let tarefa = buscarTarefa(codigo);
  tarefa.status = false;
}

function alterPrioridade(codigo, newPrioridade) {
  let tarefa = buscarTarefa(codigo);
  verifyTarefa(tarefa.tarefa, newPrioridade)

  tarefa.prioridade = newPrioridade;
}

function listTarefas(){
  console.log(tarefas)
  return tarefas
}

function atualizarTela() {
  let lista = document.getElementById("listaTarefas");
  lista.innerHTML = "";

  tarefas.forEach(tarefa => {
    let item = document.createElement("div");

    item.className = "tarefa";

    item.innerHTML = `
      <h3>${tarefa.tarefa}</h3>
      <p>Código: ${tarefa.código}</p>
      <p>Prioridade: ${tarefa.prioridade}</p>
      <p>Status: ${tarefa.status ? "Em andamento" : "Concluída"}</p>
    `;

    lista.appendChild(item);
  });
}

function cadastrarPelaTela() {
  try {
    let nome = document.getElementById("nomeTarefa").value;
    let prioridade = Number(document.getElementById("prioridade").value);

    cadTarefa(nome, prioridade);

    document.getElementById("nomeTarefa").value = "";

    atualizarTela();
  } catch (erro) {
    alert(erro.message);
  }
}

cadTarefa("Fazer Atividade escolar", 3);
cadTarefa("Editar Vídeo", 2);
listTarefas();
concluirTarefa(2);
alterPrioridade(1, 2);
listTarefas();

atualizarTela();

document.getElementById("codigoVisivel").textContent = `
${document.querySelector("script").textContent}
`;