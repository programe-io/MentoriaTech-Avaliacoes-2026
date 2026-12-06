let tarefas = [];

function cadastrar() {
  let codigo = document.getElementById("codigo").value;
  let titulo = document.getElementById("titulo").value;
  let prioridade = document.getElementById("prioridade").value;

  if (codigo == "" || titulo == "" || prioridade == "") {
    alert("Preencha todos os campos!");
    return;
  }

  if (titulo.length < 5) {
    alert("O título precisa ter no mínimo 5 caracteres!");
    return;
  }

  if (prioridade < 1 || prioridade > 3) {
    alert("A prioridade tem que ser 1, 2 ou 3!");
    return;
  }

  tarefas.push({ codigo: codigo, titulo: titulo, prioridade: Number(prioridade), concluida: false });
  listar();

  document.getElementById("codigo").value = "";
  document.getElementById("titulo").value = "";
  document.getElementById("prioridade").value = "";
}

function listar() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    let textoPrioridade = "";
    if (tarefa.prioridade == 1) textoPrioridade = "1 - Alta";
    if (tarefa.prioridade == 2) textoPrioridade = "2 - Média";
    if (tarefa.prioridade == 3) textoPrioridade = "3 - Baixa";

    let status = tarefa.concluida ? "✅ Concluída" : "⏳ Pendente";

    lista.innerHTML += `
      <tr>
        <td>${tarefa.codigo}</td>
        <td>${tarefa.titulo}</td>
        <td><span id="pri-${index}">${textoPrioridade}</span></td>
        <td>${status}</td>
        <td>
          <button onclick="concluir(${index})">Concluir</button>
          <button onclick="alterarPrioridade(${index})">Alterar Prioridade</button>
        </td>
      </tr>
    `;
  });
}

function concluir(index) {
  tarefas[index].concluida = true;
  listar();
}

function alterarPrioridade(index) {
  let celula = document.getElementById("pri-" + index);
  celula.innerHTML = `<input type="number" id="novaPri-${index}" value="${tarefas[index].prioridade}" style="width:50px"> <button onclick="salvarPri(${index})">Salvar</button>`;
}

function salvarPri(index) {
  let nova = document.getElementById("novaPri-" + index).value;
  if (nova >= 1 && nova <= 3) {
    tarefas[index].prioridade = Number(nova);
    listar();
  } else {
    alert("A prioridade tem que ser 1, 2 ou 3!");
  }
}