// Gerenciador de tarefas

let tarefas = [];
let geradorDeCodigo = 0; // só aumenta, então os códigos não se repetem

// ---------- Regras do projeto ----------

function validarDadosDaTarefa(titulo, prioridade) {
  if (titulo.length < 5) {
    throw new Error("O título deve ter no mínimo cinco caracteres");
  }

  if (prioridade < 1 || prioridade > 3) {
    throw new Error("Informe uma prioridade entre 1 e 3");
  }
}

function buscarTarefa(codigo) {
  const tarefa = tarefas.find((item) => item.codigo === codigo);

  if (!tarefa) {
    throw new Error("Código não encontrado");
  }

  return tarefa;
}

function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  geradorDeCodigo++;

  const novaTarefa = {
    codigo: geradorDeCodigo,
    titulo: titulo,
    prioridade: prioridade,
    status: true // true = em execução, false = concluída
  };

  tarefas.push(novaTarefa);
}

function listarTarefas() {
  return tarefas;
}

function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (!tarefa.status) {
    throw new Error("A tarefa já estava concluída");
  }

  tarefa.status = false;
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);

  // reaproveita a validação, passando o título que já é válido
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioridade = novaPrioridade;
}

// ---------- Ligação com a tela ----------

// Percorre o array e monta a tabela
function exibirTarefas() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  for (const tarefa of listarTarefas()) {
    const situacao = tarefa.status ? "Em execução" : "Concluída";
    const linha = lista.insertRow();

    for (const campo of [tarefa.codigo, tarefa.titulo, tarefa.prioridade, situacao]) {
      linha.insertCell().textContent = campo;
    }
  }
}

function lerTexto(id) {
  return document.getElementById(id).value;
}

function lerNumero(id) {
  const texto = lerTexto(id);

  if (texto === "") {
    throw new Error("Preencha todos os campos numéricos");
  }

  return Number(texto);
}

function mostrarMensagem(texto, tipo) {
  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

function aoEnviar(idFormulario, acao, textoSucesso) {
  const formulario = document.getElementById(idFormulario);

  // usa o clique: alguns editores online bloqueiam o envio de formulários
  formulario.querySelector("button").addEventListener("click", () => {
    try {
      acao();
      exibirTarefas();
      formulario.querySelectorAll("input").forEach((campo) => (campo.value = ""));
      mostrarMensagem(textoSucesso, "sucesso");
    } catch (erro) {
      mostrarMensagem(erro.message, "erro");
    }
  });
}

aoEnviar("form-cadastro", () => {
  cadastrarTarefa(lerTexto("titulo"), lerNumero("prioridade"));
}, "Tarefa cadastrada");

aoEnviar("form-concluir", () => {
  concluirTarefa(lerNumero("codigo-concluir"));
}, "Tarefa concluída");

aoEnviar("form-prioridade", () => {
  alterarPrioridade(lerNumero("codigo-prioridade"), lerNumero("nova-prioridade"));
}, "Prioridade alterada");
