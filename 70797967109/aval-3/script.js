javascript
// Carrega fichas salvas no navegador ou inicia com um exemplo
let fichas = JSON.parse(localStorage.getItem('fichas_anamnese')) || [
  {
    id: 1,
    data: new Date().toLocaleDateString('pt-BR'),
    nome: 'Mariana Souza',
    idade: 32,
    sexo: 'Feminino',
    telefone: '(86) 99912-3456',
    peso: 64,
    altura: 1.68,
    imc: '22.7 (Peso normal)',
    queixa: 'Dores lombares leves ao final do expediente.',
    condicoes: ['Asma / Respiratório'],
    alergias: 'Dipirona',
    medicamentos: 'Nenhum',
    fumante: 'Não fumante',
    etilismo: 'Socialmente',
    atividade: '1 a 2x na semana'
  \}
];

const form = document.getElementById('form-anamnese');
const listaFichas = document.getElementById('lista-fichas');
const buscaInput = document.getElementById('busca-paciente');
const msgVazia = document.getElementById('mensagem-vazia');
const totalFichasSpan = document.getElementById('total-fichas');

// Calcula e classifica o IMC automaticamente
function calcularIMC(peso, altura) {
  const valor = peso / (altura * altura);
  let classificacao = '';

  if (valor < 18.5) classificacao = 'Abaixo do peso';
  else if (valor < 25) classificacao = 'Peso normal';
  else if (valor < 30) classificacao = 'Sobrepeso';
  else classificacao = 'Obesidade';

  return `\${valor.toFixed(1)\} (\${classificacao\})`;
\}

// Salva no localStorage e atualiza a tela
function salvarERenderizar() {
  localStorage.setItem('fichas_anamnese', JSON.stringify(fichas));
  totalFichasSpan.textContent = fichas.length;
  renderizarFichas(buscaInput.value);
\}

// Renderiza os cards das fichas
function renderizarFichas(filtro = '') {
  listaFichas.innerHTML = '';

  const filtradas = fichas.filter(f =>
    f.nome.toLowerCase().includes(filtro.toLowerCase())
  );

  msgVazia.style.display = filtradas.length === 0 ? 'block' : 'none';

  filtradas.forEach(ficha => {
    const condicoesTexto = ficha.condicoes.length > 0 ? ficha.condicoes.join(', ') : 'Nenhuma relatada';

    const card = document.createElement('div');
    card.className = 'ficha-card';
    card.innerHTML = `
      <div class="ficha-topo">
        <div>
          <h3>\${ficha.nome\}</h3>
          <span class="ficha-data">\${ficha.idade\} anos • \${ficha.sexo\} • \${ficha.telefone\}</span>
        </div>
        <span class="ficha-data">📅 \${ficha.data\}</span>
      </div>
      <div class="ficha-info">
        <p><strong>Antropometria:</strong> \${ficha.peso\}kg / \${ficha.altura\}m — <span class="badge-imc">IMC: \${ficha.imc\}</span></p>
        <p><strong>Queixa:</strong> \${ficha.queixa\}</p>
        <p><strong>Histórico:</strong> \${condicoesTexto\}</p>
        <p><strong>Alergias:</strong> \${ficha.alergias || 'Nenhuma'\} | <strong>Medicação:</strong> \${ficha.medicamentos || 'Nenhuma'\}</p>
        <p><strong>Hábitos:</strong> \${ficha.fumante\} • Álcool: \${ficha.etilismo\} • Exercício: \${ficha.atividade\}</p>
      </div>
      <button class="btn-excluir" onclick="excluirFicha(\${ficha.id\})">Excluir Ficha</button>
    `;
    listaFichas.appendChild(card);
  \});
\}

// Salva nova ficha de anamnese
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const checkboxes = document.querySelectorAll('.checkbox-grupo input[type="checkbox"]:checked');
  const condicoesSelecionadas = Array.from(checkboxes).map(cb => cb.value);

  const novaFicha = {
    id: Date.now(),
    data: new Date().toLocaleDateString('pt-BR'),
    nome: document.getElementById('nome').value.trim(),
    idade: parseInt(document.getElementById('idade').value),
    sexo: document.getElementById('sexo').value,
    telefone: document.getElementById('telefone').value.trim(),
    peso: peso,
    altura: altura,
    imc: calcularIMC(peso, altura),
    queixa: document.getElementById('queixa').value.trim(),
    condicoes: condicoesSelecionadas,
    alergias: document.getElementById('alergias').value.trim(),
    medicamentos: document.getElementById('medicamentos').value.trim(),
    fumante: document.getElementById('fumante').value,
    etilismo: document.getElementById('etilismo').value,
    atividade: document.getElementById('atividade').value
  \};

  fichas.unshift(novaFicha);
  form.reset();
  salvarERenderizar();
\});

// Excluir ficha
function excluirFicha(id) {
  fichas = fichas.filter(f => f.id !== id);
  salvarERenderizar();
\}

// Filtro de busca por nome
buscaInput.addEventListener('input', (e) => {
  renderizarFichas(e.target.value);
\});

// Inicializa o sistema
salvarERenderizar();$0