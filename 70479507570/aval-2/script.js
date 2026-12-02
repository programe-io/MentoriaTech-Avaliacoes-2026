function adicionarTarefa() {
  let tarefa = document.getElementById("tarefa").value;

  if (tarefa === "") {
    alert("Digite uma tarefa!");
    return;
  }

  let item = document.createElement("li");
  item.textContent = tarefa;

  document.getElementById("lista").appendChild(item);

  document.getElementById("tarefa").value = "";
}