const form = document.getElementById('form-tarefa');
const input = document.getElementById('input-tarefa');
const lista = document.getElementById('lista-tarefas');
const erro = document.getElementById('mensagem-erro');

form.addEventListener('submit', function(event) {
  event.preventDefault();
  const texto = input.value.trim();

  if (texto.length < 3) {
    erro.textContent = 'A tarefa deve ter pelo menos 3 caracteres.';
    return;
  }

  erro.textContent = '';

  const item = document.createElement('li');
  item.innerHTML = `
    <span>${texto}</span>
    <button type="button" onclick="this.parentElement.remove()">Remover</button>
  `;

  lista.appendChild(item);
  input.value = '';
  input.focus();
});