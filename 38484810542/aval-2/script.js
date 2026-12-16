/* ============================================================
   SISTEMA DE GERENCIAMENTO DE TAREFAS
   Cada tarefa é um objeto:
   { codigo, titulo, prioridade, concluida }

   prioridade: 1 = alta, 2 = média, 3 = baixa
   ============================================================ */

/* ---------- 1. CONSTANTES E ESTADO ---------- */

const CHAVE = 'tarefas.lista.v1';

const PRIORIDADES = {
  1: '1 - Alta',
  2: '2 - Média',
  3: '3 - Baixa'
};

const TITULO_MINIMO = 5; // regra: título com no mínimo 5 caracteres

let tarefas = carregarTarefas();
let edicao = null; // guarda o código da tarefa que está sendo alterada

/* ---------- 2. PERSISTÊNCIA ---------- */

function carregarTarefas() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    const dados = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    return [];
  }
}

function salvarTarefas() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(tarefas));
  } catch (erro) {
    aviso('Não foi possível salvar os dados no navegador.', 'erro');
  }
}

/* ---------- 3. REFERÊNCIAS DO DOM ---------- */

const form        = document.getElementById('formTarefa');
const campoCodigo = document.getElementById('codigo');
const campoTitulo = document.getElementById('titulo');
const campoPrior  = document.getElementById('prioridade');

const corpoTabela  = document.getElementById('corpoTabela');
const statTotal     = document.getElementById('statTotal');
const statPendentes = document.getElementById('statPendentes');
const statConcluidas= document.getElementById('statConcluidas');
const statAlta      = document.getElementById('statAlta');

const overlay        = document.getElementById('overlay');
const modalTitulo    = document.getElementById('modalTitulo');
const modalDescricao = document.getElementById('modalDescricao');
const modalPrioridade= document.getElementById('modalPrioridade');
const modalErro      = document.getElementById('modalErro');
const modalSalvar    = document.getElementById('modalSalvar');
const modalCancelar  = document.getElementById('modalCancelar');

/* ---------- 4. VALIDAÇÃO (as duas regras + código) ---------- */

function validarTarefa(tarefa) {
  // Código
  if (!tarefa.codigo) return 'Informe o código da tarefa.';
  if (tarefa.codigo.length < 2) return 'O código deve ter ao menos 2 caracteres.';

  const repetido = tarefas.some(function (item) {
    return item.codigo.toLowerCase() === tarefa.codigo.toLowerCase();
  });
  if (repetido) return 'Já existe uma tarefa com esse código.';

  // REGRA 1: título com no mínimo 5 caracteres
  if (!tarefa.titulo) return 'Informe o título da tarefa.';
  if (tarefa.titulo.length < TITULO_MINIMO) {
    return 'O título deve ter no mínimo ' + TITULO_MINIMO + ' caracteres.';
  }

  // REGRA 2: prioridade entre 1 (alta) e 3 (baixa)
  if (!Number.isInteger(tarefa.prioridade) || tarefa.prioridade < 1 || tarefa.prioridade > 3) {
    return 'A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).';
  }

  return ''; // string vazia = dados válidos
}

/* ---------- 5. CADASTRAR TAREFA ---------- */

form.addEventListener('submit', function (evento) {
  evento.preventDefault(); // não recarrega a página

  const textoPrioridade = campoPrior.value.trim();

  const novaTarefa = {
    codigo: campoCodigo.value.trim(),
    titulo: campoTitulo.value.trim(),
    prioridade: textoPrioridade === '' ? 0 : Number(textoPrioridade),
    concluida: false
  };

  const mensagem = validarTarefa(novaTarefa);
  if (mensagem !== '') {
    aviso(mensagem, 'erro');
    return; // interrompe o cadastro
  }

  tarefas.push(novaTarefa); // 1) atualiza o estado
  salvarTarefas();          // 2) salva no navegador
  renderizar();             // 3) redesenha a tabela

  form.reset();
  campoPrior.value = '';
  campoCodigo.focus();

  aviso('Tarefa cadastrada com sucesso.', 'ok');
});

/* ---------- 6. LISTAR TAREFAS ---------- */

function renderizar() {
  corpoTabela.textContent = ''; // limpa a tabela

  if (tarefas.length === 0) {
    const linha = document.createElement('tr');
    const celula = document.createElement('td');

    celula.colSpan = 5;
    celula.className = 'empty';
    celula.textContent = 'Nenhuma tarefa cadastrada. Use o formulário para criar a primeira.';

    linha.appendChild(celula);
    corpoTabela.appendChild(linha);
  } else {
    tarefas.forEach(function (tarefa) {
      corpoTabela.appendChild(criarLinha(tarefa));
    });
  }

  atualizarResumo();
}

function criarCelula(conteudo, classe) {
  const td = document.createElement('td');
  if (classe) td.className = classe;

  if (conteudo instanceof Node) {
    td.appendChild(conteudo);
  } else {
    td.textContent = conteudo;
  }

  return td;
}

function criarLinha(tarefa) {
  const tr = document.createElement('tr');

  // Tarefa concluída recebe a classe que risca o título (CSS)
  if (tarefa.concluida) tr.className = 'concluida';

  // Código
  const spanCodigo = document.createElement('span');
  spanCodigo.className = 'code';
  spanCodigo.textContent = tarefa.codigo;
  tr.appendChild(criarCelula(spanCodigo));

  // Título
  tr.appendChild(criarCelula(tarefa.titulo, 'titulo'));

  // Prioridade (selo colorido)
  const seloPrioridade = document.createElement('span');
  seloPrioridade.className = 'badge prio-' + tarefa.prioridade;
  seloPrioridade.textContent = PRIORIDADES[tarefa.prioridade] || tarefa.prioridade;
  tr.appendChild(criarCelula(seloPrioridade));

  // Status
  const seloStatus = document.createElement('span');
  seloStatus.className = 'badge ' + (tarefa.concluida ? 'status-concluida' : 'status-pendente');
  seloStatus.textContent = tarefa.concluida ? 'Concluída' : 'Pendente';
  tr.appendChild(criarCelula(seloStatus));

  // Ações
  const tdAcoes = document.createElement('td');
  const caixa = document.createElement('div');
  caixa.className = 'acoes';

  caixa.appendChild(criarBotao(
    tarefa.concluida ? 'Reabrir' : 'Concluir',
    'concluir',
    tarefa.codigo,
    'btn ok'
  ));

  caixa.appendChild(criarBotao('Prioridade', 'prioridade', tarefa.codigo, 'btn soft'));

  tdAcoes.appendChild(caixa);
  tr.appendChild(tdAcoes);

  return tr;
}

function criarBotao(texto, acao, codigo, classes) {
  const botao = document.createElement('button');

  botao.type = 'button';
  botao.className = classes + ' small';
  botao.textContent = texto;

  // dataset vira atributos data-acao e data-codigo no HTML
  botao.dataset.acao = acao;
  botao.dataset.codigo = codigo;

  return botao;
}

/* ---------- 7. RESUMO ---------- */

function atualizarResumo() {
  const concluidas = tarefas.filter(function (tarefa) {
    return tarefa.concluida;
  }).length;

  const pendentes = tarefas.length - concluidas;

  const altaPrioridade = tarefas.filter(function (tarefa) {
    return tarefa.prioridade === 1;
  }).length;

  statTotal.textContent = tarefas.length;
  statPendentes.textContent = pendentes;
  statConcluidas.textContent = concluidas;
  statAlta.textContent = altaPrioridade;
}

/* ---------- 8. AÇÕES DA TABELA (delegação de evento) ---------- */

// Um único listener na tabela identifica qual botão foi clicado
corpoTabela.addEventListener('click', function (evento) {
  const botao = evento.target.closest('button[data-acao]');
  if (!botao) return;

  const codigo = botao.dataset.codigo;
  const acao = botao.dataset.acao;

  if (acao === 'concluir') alternarConclusao(codigo);
  if (acao === 'prioridade') abrirEdicao(codigo);
});

/* ---------- 9. MARCAR / DESMARCAR COMO CONCLUÍDA ---------- */

function alternarConclusao(codigo) {
  const tarefa = tarefas.find(function (item) {
    return item.codigo === codigo;
  });

  if (!tarefa) return; // não encontrada

  tarefa.concluida = !tarefa.concluida; // inverte true/false

  salvarTarefas();
  renderizar();

  aviso(
    tarefa.concluida ? 'Tarefa marcada como concluída.' : 'Tarefa reaberta (pendente).',
    'ok'
  );
}

/* ---------- 10. ALTERAR PRIORIDADE ---------- */

function abrirEdicao(codigo) {
  const tarefa = tarefas.find(function (item) {
    return item.codigo === codigo;
  });

  if (!tarefa) return; // não encontrada

  edicao = codigo;

  modalTitulo.textContent = 'Alterar prioridade';
  modalDescricao.textContent = tarefa.codigo + ' — ' + tarefa.titulo;
  modalPrioridade.value = String(tarefa.prioridade);

  modalErro.hidden = true;
  modalErro.textContent = '';

  overlay.hidden = false;
  modalPrioridade.focus();
}

function fecharEdicao() {
  overlay.hidden = true;
  edicao = null;
}

function confirmarEdicao() {
  if (!edicao) return;

  const novaPrioridade = Number(modalPrioridade.value);

  // mesma regra: prioridade entre 1 e 3
  if (!Number.isInteger(novaPrioridade) || novaPrioridade < 1 || novaPrioridade > 3) {
    modalErro.textContent = 'A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).';
    modalErro.hidden = false;
    return;
  }

  const tarefa = tarefas.find(function (item) {
    return item.codigo === edicao;
  });

  if (!tarefa) {
    fecharEdicao();
    return;
  }

  tarefa.prioridade = novaPrioridade;

  salvarTarefas();
  renderizar();
  fecharEdicao();

  aviso('Prioridade alterada para ' + PRIORIDADES[novaPrioridade] + '.', 'ok');
}

modalSalvar.addEventListener('click', confirmarEdicao);
modalCancelar.addEventListener('click', fecharEdicao);

// Enter confirma, Esc fecha
modalPrioridade.addEventListener('keydown', function (evento) {
  if (evento.key === 'Enter') {
    evento.preventDefault();
    confirmarEdicao();
  }
});

overlay.addEventListener('click', function (evento) {
  if (evento.target === overlay) fecharEdicao();
});

document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape' && !overlay.hidden) fecharEdicao();
});

/* ---------- 11. AVISOS (toast) ---------- */

const elementoToast = document.getElementById('toast');
let timerToast = null;

function aviso(mensagem, tipo) {
  elementoToast.textContent = mensagem;
  elementoToast.className = 'toast show ' + (tipo || '');

  clearTimeout(timerToast);
  timerToast = setTimeout(function () {
    elementoToast.className = 'toast ' + (tipo || '');
  }, 2800);
}

/* ---------- 12. INICIALIZAÇÃO ---------- */

renderizar();
campoCodigo.focus();
