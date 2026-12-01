const form = document.getElementById('imc-form');
const listaHistorico = document.getElementById('lista-historico');
const btnLimpar = document.getElementById('btn-limpar');

let historico = JSON.parse(localStorage.getItem('historico_imc')) || [];

function obterDadosIMC(imc) {
  if (imc < 18.5) {
    return {
      faixa: 'abaixo',
      titulo: 'Abaixo do peso',
      descricao: 'O peso está abaixo do recomendado para a altura. Pode indicar carência nutricional ou biotipo naturalmente magro; recomenda-se avaliação nutricional.',
      classeBox: 'cor-abaixo',
      classeBadge: 'badge-abaixo'
    \};
  \} else if (imc < 25) {
    return {
      faixa: 'normal',
      titulo: 'Peso normal (Eutrofia)',
      descricao: 'O peso está dentro da faixa considerada saudável pela Organização Mundial da Saúde (OMS), apresentando menor risco para doenças metabólicas.',
      classeBox: 'cor-normal',
      classeBadge: 'badge-normal'
    \};
  \} else if (imc < 30) {
    return {
      faixa: 'sobrepeso',
      titulo: 'Sobrepeso',
      descricao: 'O peso está acima do ideal para a altura. É importante observar hábitos alimentares, composição corporal (massa muscular vs. gordura) e atividade física.',
      classeBox: 'cor-sobrepeso',
      classeBadge: 'badge-sobrepeso'
    \};
  \} else if (imc < 35) {
    return {
      faixa: 'obesidade1',
      titulo: 'Obesidade Grau I',
      descricao: 'Sinal de alerta para aumento do risco de condições como hipertensão e diabetes. Recomenda-se acompanhamento médico e nutricional.',
      classeBox: 'cor-obesidade',
      classeBadge: 'badge-obesidade'
    \};
  \} else if (imc < 40) {
    return {
      faixa: 'obesidade2',
      titulo: 'Obesidade Grau II',
      descricao: 'Risco elevado de comorbidades associadas ao excesso de peso. É fundamental buscar orientação profissional multidisciplinar.',
      classeBox: 'cor-obesidade',
      classeBadge: 'badge-obesidade'
    \};
  \} else {
    return {
      faixa: 'obesidade3',
      titulo: 'Obesidade Grau III',
      descricao: 'Grau mais elevado de obesidade, com risco muito alto à saúde. Requer acompanhamento clínico especializado e contínuo.',
      classeBox: 'cor-obesidade',
      classeBadge: 'badge-obesidade'
    \};
  \}
\}

function exibirResultado(registro) {
  document.getElementById('estado-vazio').classList.add('hidden');
  document.getElementById('resultado-conteudo').classList.remove('hidden');

  const info = obterDadosIMC(registro.imc);

  document.getElementById('res-nome').textContent = registro.nome;
  
  const badge = document.getElementById('res-badge');
  badge.textContent = registro.imc.toFixed(1).replace('.', ',');
  badge.className = `imc-badge \${info.classeBadge\}`;

  const box = document.getElementById('res-box');
  box.className = `classificacao-box \${info.classeBox\}`;
  document.getElementById('res-classificacao').textContent = info.titulo;
  document.getElementById('res-descricao').textContent = info.descricao;

  // Cálculo do peso ideal (IMC 18.5 a 24.9)
  const pesoMin = 18.5 * (registro.altura * registro.altura);
  const pesoMax = 24.9 * (registro.altura * registro.altura);
  document.getElementById('res-peso-ideal').textContent = 
    `\${pesoMin.toFixed(1)\} kg a \${pesoMax.toFixed(1)\} kg`;

  let textoDiferenca = 'Dentro do peso ideal';
  if (registro.peso < pesoMin) {
    textoDiferenca = `\${(pesoMin - registro.peso).toFixed(1)\} kg abaixo do mínimo`;
  \} else if (registro.peso > pesoMax) {
    textoDiferenca = `\${(registro.peso - pesoMax).toFixed(1)\} kg acima do máximo`;
  \}
  document.getElementById('res-diferenca').textContent = textoDiferenca;

  // Destacar linha na tabela OMS
  document.querySelectorAll('#tabela-referencia tr').forEach(tr => {
    tr.classList.remove('destaque');
    if (tr.dataset.faixa === info.faixa) {
      tr.classList.add('destaque');
    \}
  \});
\}

function renderizarHistorico() {
  listaHistorico.innerHTML = '';

  if (historico.length === 0) {
    listaHistorico.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; color: #64748b;">
          Nenhum paciente registrado ainda.
        </td>
      </tr>
    `;
    return;
  \}

  historico.forEach((item, index) => {
    const info = obterDadosIMC(item.imc);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>\${item.data\}</td>
      <td><strong>\${item.nome\}</strong></td>
      <td>\${item.peso.toFixed(1)\} kg</td>
      <td>\${item.altura.toFixed(2)\} m</td>
      <td><strong>\${item.imc.toFixed(1).replace('.', ',')\}</strong></td>
      <td>\${info.titulo\}</td>
      <td>
        <button class="btn-acao" onclick="verRegistro(\${index\})">Ver</button>
        <button class="btn-acao btn-excluir" onclick="excluirRegistro(\${index\})">Excluir</button>
      </td>
    `;
    listaHistorico.appendChild(tr);
  \});
\}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const peso = parseFloat(document.getElementById('peso').value);
  let altura = parseFloat(document.getElementById('altura').value);

  // Converte automaticamente se digitado em centímetros (ex: 175 -> 1.75)
  if (altura > 3) {
    altura = altura / 100;
  \}

  if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    alert('Por favor, preencha todos os campos corretamente.');
    return;
  \}

  const imc = peso / (altura * altura);
  const novoRegistro = {
    nome,
    peso,
    altura,
    imc,
    data: new Date().toLocaleDateString('pt-BR')
  \};

  historico.unshift(novoRegistro);
  localStorage.setItem('historico_imc', JSON.stringify(historico));

  exibirResultado(novoRegistro);
  renderizarHistorico();
  form.reset();
\});

window.verRegistro = (index) => {
  exibirResultado(historico[index]);
  window.scrollTo({ top: 0, behavior: 'smooth' \});
\};

window.excluirRegistro = (index) => {
  historico.splice(index, 1);
  localStorage.setItem('historico_imc', JSON.stringify(historico));
  renderizarHistorico();
\};

btnLimpar.addEventListener('click', () => {
  if (historico.length > 0 && confirm('Deseja apagar todo o histórico de pacientes?')) {
    historico = [];
    localStorage.removeItem('historico_imc');
    renderizarHistorico();
  \}
\});

// Inicializa a tabela ao abrir a página
renderizarHistorico();$0