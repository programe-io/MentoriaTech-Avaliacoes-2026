const form = document.getElementById("form-tarefa");
const tituloInput = document.getElementById("titulo");
const lista = document.getElementById("lista-tarefas");

let tarefas = [];

function render() {
  lista.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="tarefa-texto ${tarefa.concluida ? "concluida" : ""}" data-index="${index}">${tarefa.titulo}</span>
      <button class="btn-remover" data-index="${index}">X</button>
    `;
    lista.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = tituloInput.value.trim();
  if (!titulo) return;

  tarefas.push({ titulo, concluida: false });
  render();
  form.reset();
  tituloInput.focus();
});

lista.addEventListener("click", (e) => {
  const texto = e.target.closest(".tarefa-texto");
  if (texto) {
    const idx = Number(texto.dataset.index);
    tarefas[idx].concluida = !tarefas[idx].concluida;
    render();
    return;
  }

  const btn = e.target.closest(".btn-remover");
  if (btn) {
    const idx = Number(btn.dataset.index);
    tarefas.splice(idx, 1);
    render();
  }
});

render();