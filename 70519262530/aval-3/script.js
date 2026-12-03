let fichas = JSON.parse(localStorage.getItem('fichasAnamnese')) || [];

const formAnamnese = document.getElementById('form-anamnese');
const listaFichas = document.getElementById('lista-fichas');
const totalFichasEl = document.getElementById('total-fichas');
const inputBusca = document.getElementById('busca');

const inputPeso = document.getElementById('peso');
const inputAltura = document.getElementById('altura');
const imcPreview = document.getElementById('imc-preview');

// Calcula o IMC e retorna texto classificado
function calcularIMC(peso, altura) {
  if (!peso || !altura || altura <= 0) return null;

  const imc = peso / (altura * altura);
  let classificacao = '';

  if (imc < 18.5) classificacao = 'Abaixo do peso';
  else if (imc < 25) classificacao = 'Peso normal';
  else if (imc < 30) classificacao = 'Sobrepeso';
  else classificacao = 'Obesidade';

  return `${imc.toFixed(1)} kg/m² (${classificacao})`;
}

// Atualiza a prévia do IMC enquanto a enfermeira digita peso e altura
function atualizarPreviewIMC() {
  const peso = parseFloat(inputPeso.value);
  const altura = parseFloat(inputAltura.value);
  const resultado = calcularIMC(peso, altura);

  imcPreview.textContent = resultado
    ? `IMC calculado: ${resultado}`
    : 'IMC calculado: --';
}

inputPeso.addEventListener('input', atualizarPreviewIMC);
inputAltura.addEventListener('input', atualizarPreviewIMC);

// Salva no navegador
function salvarDados() {
  localStorage.setItem('fichasAnamnese', JSON.stringify(fichas));
}

// Renderiza as fichas na tela
function renderizarFichas(filtro = '') {
  listaFichas.innerHTML = '';

  const termo = filtro.toLowerCase();
  const filtradas = fichas.filter(f =>
    f.nome.toLowerCase().includes(termo) ||
    f.queixa.toLowerCase().includes(termo)
  );

  totalFichasEl.textContent = filtradas.length;

  if (filtradas.length === 0) {
    listaFichas.innerHTML = '<p style="color: #64748b; text-align: center;">Nenhuma ficha de anamnese registrada.</p>';
    return;
  }

  filtradas.forEach(ficha => {
    const temAlergia = ficha.alergias && ficha.alergias.toLowerCase() !== 'nega' && ficha.alergias.toLowerCase() !== 'não';

    const card = document.createElement('div');
    card.className = 'ficha-card';
    card.innerHTML = `
      <div class="ficha-topo">
        <div>
          <h3>${ficha.nome} (${ficha.idade} anos - ${ficha.sexo})</h3>
          <span class="ficha-meta">Tipo Sanguíneo: <strong>${ficha.tipoSanguineo}</strong> | Tel: ${ficha.telefone || 'Não informado'}</span>
        </div>
        <span class="ficha-meta">${ficha.dataHora}</span>
      </div>

      <div class="sinais-vitais-bar">
        <span class="sinal-tag">PA: ${ficha.pa} mmHg</span>
        <span class="sinal-tag">FC: ${ficha.fc} bpm</span>
        <span class="sinal-tag">Temp: ${ficha.temp} °C</span>
        <span class="sinal-tag">SpO₂: ${ficha.spo2}%</span>
        ${ficha.imc ? `<span class="sinal-tag">IMC: ${ficha.imc}</span>` : ''}
      </div>

      ${temAlergia ? `<div class="alerta-alergia">⚠ Alergias: ${ficha.alergias}</div>` : ''}

      <div class="ficha-detalhes">
        <p><strong>Queixa Principal / HDA:</strong> ${ficha.queixa}</p>
        <p><strong>Comorbidades:</strong> ${ficha.comorbidades.length > 0 ? ficha.comorbidades.join(', ') : 'Nega comorbidades'}</p>
        <p><strong>Medicações em uso:</strong> ${ficha.medicacoes || 'Nega'}</p>
        ${!temAlergia ? `<p><strong>Alergias:</strong> ${ficha.alergias || 'Nega'}</p>` : ''}
      </div>

      <div class="ficha-rodape">
        <span>Responsável: <strong>${ficha.enfermeira}</strong></span>
        <button class="btn-excluir" onclick="excluirFicha(${ficha.id})">Excluir Registro</button>
      </div>
    `;
    listaFichas.appendChild(card);
  });
}

// Registra nova ficha de anamnese
formAnamnese.addEventListener('submit', function(event) {
  event.preventDefault();

  const peso = parseFloat(inputPeso.value);
  const altura = parseFloat(inputAltura.value);

  const checkboxes = document.querySelectorAll('input[name="comorbidade"]:checked');
  const comorbidades = Array.from(checkboxes).map(cb => cb.value);

  const agora = new Date();
  const dataHora = agora.toLocaleDateString('pt-BR') + ' às ' + agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const novaFicha = {
    id: Date.now(),
    nome: document.getElementById('nome').value.trim(),
    idade: document.getElementById('idade').value,
    sexo: document.getElementById('sexo').value,
    tipoSanguineo: document.getElementById('tipo-sanguineo').value,
    telefone: document.getElementById('telefone').value.trim(),
    pa: document.getElementById('pa').value.trim(),
    fc: document.getElementById('fc').value,
    temp: document.getElementById('temp').value,
    spo2: document.getElementById('spo2').value,
    imc: calcularIMC(peso, altura),
    queixa: document.getElementById('queixa').value.trim(),
    comorbidades,
    alergias: document.getElementById('alergias').value.trim(),
    medicacoes: document.getElementById('medicacoes').value.trim(),
    enfermeira: document.getElementById('enfermeira').value.trim(),
    dataHora
  };

  fichas.unshift(novaFicha);
  salvarDados();
  renderizarFichas(inputBusca.value);
  formAnamnese.reset();
  imcPreview.textContent = 'IMC calculado: --';
});

// Exclui ficha
function excluirFicha(id) {
  fichas = fichas.filter(f => f.id !== id);
  salvarDados();
  renderizarFichas(inputBusca.value);
}

// Filtro de busca
inputBusca.addEventListener('input', function() {
  renderizarFichas(this.value);
});

// Inicializa a visualização
renderizarFichas();