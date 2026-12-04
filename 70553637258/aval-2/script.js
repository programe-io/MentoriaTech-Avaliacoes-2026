const $ = id => document.getElementById(id);
const CHAVE = 'tarefas';
const NOMES = { alta: 'Alta', media: 'Média', baixa: 'Baixa' };
let tarefas = [];
let editando = null;

try { tarefas = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) {}

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(tarefas)); } catch (e) {}
}

function botao(texto, classe, acao) {
  const b = document.createElement('button');
  b.textContent = texto;
  b.className = classe;
  b.onclick = acao;
  return b;
}

function mostrar() {
  const busca = $('busca').value.toLowerCase();
  const filtro = $('filtro').value;
  const visiveis = tarefas.filter(t =>
    t.titulo.toLowerCase().includes(busca) &&
    (filtro === 'todas' || (filtro === 'concluidas') === t.concluida));

  $('lista').replaceChildren(...visiveis.map(t => {
    const li = document.createElement('li');
    li.className = t.prioridade + (t.concluida ? ' concluida' : '');

    const info = document.createElement('div');
    info.className = 'info';
    const nome = document.createElement('strong');
    nome.textContent = t.titulo;
    const detalhe = document.createElement('small');
    const prazo = t.prazo ? t.prazo.split('-').reverse().join('/') : 'sem prazo';
    detalhe.textContent = `Prioridade: ${NOMES[t.prioridade]} | Prazo: ${prazo}`;
    info.append(nome, detalhe);

    li.append(info,
      botao(t.concluida ? 'Reabrir' : 'Concluir', 'verde', () => {
        t.concluida = !t.concluida;
        salvar(); mostrar();
      }),
      botao('Editar', 'cinza', () => {
        editando = t.id;
        $('titulo').value = t.titulo;
        $('prioridade').value = t.prioridade;
        $('prazo').value = t.prazo;
        $('salvar').textContent = 'Salvar';
        $('cancelar').hidden = false;
        $('titulo').focus();
      }),
      botao('Excluir', 'vermelho', () => {
        if (!confirm('Excluir esta tarefa?')) return;
        tarefas = tarefas.filter(x => x.id !== t.id);
        if (editando === t.id) limpar();
        salvar(); mostrar();
      }));
    return li;
  }));

  const feitas = tarefas.filter(t => t.concluida).length;
  $('resumo').textContent = `Total: ${tarefas.length} | Pendentes: ${tarefas.length - feitas} | Concluídas: ${feitas}`;
  $('vazio').hidden = visiveis.length > 0;
}

function limpar() {
  editando = null;
  $('form').reset();
  $('salvar').textContent = 'Adicionar';
  $('cancelar').hidden = true;
}

$('form').onsubmit = e => {
  e.preventDefault();
  const dados = {
    titulo: $('titulo').value.trim(),
    prioridade: $('prioridade').value,
    prazo: $('prazo').value
  };
  if (!dados.titulo) return;
  if (editando) {
    Object.assign(tarefas.find(t => t.id === editando), dados);
  } else {
    tarefas.push({ id: Date.now(), concluida: false, ...dados });
  }
  limpar(); salvar(); mostrar();
};

$('cancelar').onclick = limpar;
$('busca').oninput = mostrar;
$('filtro').onchange = mostrar;
mostrar();