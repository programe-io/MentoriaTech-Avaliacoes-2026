const $ = id => document.getElementById(id);
const CHAVE = 'pacientesIMC';
const MENOR = 'Menor de 20: usar curva por idade';
const CLASSES = ['Abaixo do peso','Peso normal','Sobrepeso','Obesidade grau I','Obesidade grau II','Obesidade grau III', MENOR];
let pacientes = [];
let editando = null;

try { pacientes = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) {}
CLASSES.forEach(c => $('filtro').add(new Option(c, c)));

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(pacientes)); }
  catch (e) { alert('Não foi possível salvar neste navegador.'); }
}
const numero = v => Number(String(v).trim().replace(',', '.'));
const br = (v, casas = 1) => v.toFixed(casas).replace('.', ',');
const imc = p => Math.round(p.peso / (p.altura * p.altura) * 10) / 10;

// Vírgula automática: peso 705 vira 70,5 e altura 175 vira 1,75
const digitos = v => v.replace(/\D/g, '');
$('peso').oninput = e => {
  const d = digitos(e.target.value).replace(/^0+/, '').slice(0, 4);
  e.target.value = d.length > 1 ? d.slice(0, -1) + ',' + d.slice(-1) : d;
};
$('altura').oninput = e => {
  const d = digitos(e.target.value).slice(0, 3);
  e.target.value = d.length > 1 ? d[0] + ',' + d.slice(1) : d;
};

function classificar(p) {
  if (p.idade < 20) return MENOR;
  const v = imc(p);
  if (v < 18.5) return CLASSES[0];
  if (v < 25) return CLASSES[1];
  if (v < 30) return CLASSES[2];
  if (v < 35) return CLASSES[3];
  if (v < 40) return CLASSES[4];
  return CLASSES[5];
}

function mostrarResultado(p) {
  const linhas = [`Paciente: ${p.nome} (${p.idade} anos)`, `IMC: ${br(imc(p))}`, `Classificação: ${classificar(p)}`];
  if (p.idade >= 20) {
    linhas.push(`Faixa de peso para IMC normal: ${br(18.5 * p.altura ** 2)} a ${br(24.9 * p.altura ** 2)} kg`);
  }
  if (p.idade >= 60) linhas.push('Obs.: para idosos, os pontos de corte podem ser diferentes.');
  linhas.push('O IMC é uma triagem e não substitui a avaliação profissional.');
  $('resultado').textContent = linhas.join('\n');
  $('resultado').style.whiteSpace = 'pre-line';
  $('resultado').hidden = false;
}

function limparForm() {
  $('form').reset();
  editando = null;
  $('tituloForm').textContent = 'Cadastrar paciente';
}

function celula(linha, texto) {
  linha.insertCell().textContent = texto;
}

function botao(pai, texto, acao, classe = '') {
  const b = document.createElement('button');
  b.textContent = texto;
  b.className = classe;
  b.onclick = acao;
  pai.appendChild(b);
}

function visiveis() {
  const termo = $('busca').value.toLowerCase();
  const lista = pacientes.filter(p =>
    p.nome.toLowerCase().includes(termo) &&
    (!$('filtro').value || classificar(p) === $('filtro').value));
  const ordem = $('ordem').value;
  return lista.sort((a, b) =>
    ordem === 'nome' ? a.nome.localeCompare(b.nome) :
    ordem === 'imc' ? imc(b) - imc(a) : b.id - a.id);
}

function atualizar() {
  const corpo = $('lista');
  corpo.innerHTML = '';
  visiveis().forEach(p => {
    const tr = corpo.insertRow();
    [p.nome, p.idade, br(p.peso) + ' kg', br(p.altura, 2) + ' m', br(imc(p)), classificar(p)]
      .forEach(t => celula(tr, t));
    ['Nome','Idade','Peso','Altura','IMC','Classificação'].forEach((r, i) => tr.cells[i].dataset.rotulo = r);
    const td = tr.insertCell();
    botao(td, 'Ver', () => { mostrarResultado(p); $('resultado').scrollIntoView({behavior:'smooth'}); });
    botao(td, 'Editar', () => {
      editando = p.id;
      $('nome').value = p.nome;
      $('idade').value = p.idade;
      $('peso').value = br(p.peso);
      $('altura').value = br(p.altura, 2);
      $('tituloForm').textContent = 'Editando: ' + p.nome;
      window.scrollTo({top:0, behavior:'smooth'});
    });
    botao(td, 'Apagar', () => {
      if (!confirm(`Remover ${p.nome}?`)) return;
      pacientes = pacientes.filter(x => x.id !== p.id);
      if (editando === p.id) limparForm();
      $('resultado').hidden = true;
      salvar(); atualizar();
    }, 'destaque');
  });
  if (!corpo.rows.length) {
    const c = corpo.insertRow().insertCell();
    c.colSpan = 7;
    c.textContent = 'Nenhum paciente encontrado.';
  }
  const adultos = pacientes.filter(p => p.idade >= 20);
  $('total').textContent = pacientes.length;
  $('media').textContent = adultos.length ? br(adultos.reduce((s, p) => s + imc(p), 0) / adultos.length) : '-';
  $('fora').textContent = adultos.filter(p => classificar(p) !== 'Peso normal').length;
}

$('form').onsubmit = e => {
  e.preventDefault();
  const p = {
    id: editando || Date.now(),
    nome: $('nome').value.trim(),
    idade: Number($('idade').value),
    peso: numero($('peso').value),
    altura: numero($('altura').value)
  };
  if (p.altura > 3) p.altura /= 100;
  if (!p.nome || !(p.peso >= 1 && p.peso <= 500) || !(p.altura >= 0.4 && p.altura <= 2.8)) {
    alert('Confira o nome, o peso e a altura.');
    return;
  }
  pacientes = pacientes.filter(x => x.id !== p.id).concat(p);
  salvar(); limparForm(); mostrarResultado(p); atualizar();
};

$('limpar').onclick = () => { limparForm(); $('resultado').hidden = true; };
$('busca').oninput = $('filtro').onchange = $('ordem').onchange = atualizar;
$('imprimir').onclick = () => window.print();

$('apagarTudo').onclick = () => {
  if (!pacientes.length || !confirm('Apagar TODOS os pacientes?')) return;
  pacientes = [];
  limparForm(); $('resultado').hidden = true;
  salvar(); atualizar();
};

$('exportar').onclick = () => {
  const aspas = t => {
    let s = String(t);
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const linhas = [['Nome','Idade','Peso','Altura','IMC','Classificação']]
    .concat(pacientes.map(p => [p.nome, p.idade, br(p.peso), br(p.altura, 2), br(imc(p)), classificar(p)]));
  const csv = '\ufeff' + linhas.map(l => l.map(aspas).join(';')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv'}));
  a.download = 'pacientes_imc.csv';
  a.click();
};

atualizar();