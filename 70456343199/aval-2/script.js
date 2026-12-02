let total = 0;

function adicionar() {
  let campo = document.getElementById("tarefa");
  let texto = campo.value;

  if (texto === "") {
    alert("Digite uma tarefa primeiro!");
    return;
  }

  let lista = document.getElementById("lista");
  let item = document.createElement("li");
  item.innerText = texto;
  lista.appendChild(item);

  total = total + 1;
  document.getElementById("contador").innerText = "Você tem " + total + " tarefas";

  campo.value = "";
}