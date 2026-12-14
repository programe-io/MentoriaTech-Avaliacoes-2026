let tarefas = [];
let proximoCodigo = 1;

const form = document.getElementById('form-tarefa');
const lista = document.getElementById('lista-tarefas');
const erro = document.getElementById('erro');

function validar(titulo, prioridade) {
  if (titulo.trim().length < 5) return 'O título deve ter no mínimo 5 caracteres.';
  if (isNaN(prioridade) || prioridade < 1 || prioridade > 3) return 'A prioridade deve ser entre 1 (alta) e 3 (baixa).';
  return null;
}

function cadastrarTarefa(titulo, prioridade) {
  const msgErro = validar(titulo, prioridade);
  if (msgErro) {
    erro.textContent = msgErro;
    return;
  }
  erro.textContent = '';
  tarefas.push({
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade: Number(prioridade),
    concluida: false
  });
  listarTarefas();
}

function concluirTarefa(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);
  if (tarefa) tarefa.concluida = !tarefa.concluida;
  listarTarefas();
}

function alterarPrioridade(codigo) {
  const nova = Number(prompt('Nova prioridade (1 = Alta, 2 = Média, 3 = Baixa):'));
  if (isNaN(nova) || nova < 1 || nova > 3) {
    alert('Prioridade inválida! Digite um valor entre 1 e 3.');
    return;
  }
  const tarefa = tarefas.find(t => t.codigo === codigo);
  if (tarefa) tarefa.prioridade = nova;
  listarTarefas();
}

function listarTarefas() {
  lista.innerHTML = '';
  tarefas.forEach(t => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="${t.concluida ? 'concluida' : ''}">
        #${t.codigo} - ${t.titulo} (P${t.prioridade})
      </span>
      <div class="acoes">
        <button onclick="concluirTarefa(${t.codigo})">${t.concluida ? 'Desfazer' : 'Concluir'}</button>
        <button onclick="alterarPrioridade(${t.codigo})">Prioridade</button>
      </div>
    `;
    lista.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const titulo = document.getElementById('titulo').value;
  const prioridade = Number(document.getElementById('prioridade').value);
  cadastrarTarefa(titulo, prioridade);
  if (!erro.textContent) form.reset();
});