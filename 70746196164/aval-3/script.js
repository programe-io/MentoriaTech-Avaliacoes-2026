
// Sistema de Anamnese
// Formulário demonstrativo com geração de resumo e impressão.

// Selecionar elementos da página
const form = document.getElementById('anamnesisForm');

const result = document.getElementById('result');

const summary = document.getElementById('summary');

// Campos que serão exibidos no resumo
const fields = [
  ['Identificação', 'name', 'Nome completo'],
  ['Nascimento', 'birth', 'Data de nascimento'],
  ['Telefone', 'phone', 'Telefone'],
  ['Profissão', 'occupation', 'Profissão'],
  ['Data do atendimento', 'visitDate', 'Data do atendimento'],
  ['Queixa principal', 'complaint', 'Queixa principal'],
  ['Início da queixa', 'onset', 'Quando começou'],
  ['Evolução', 'evolution', 'Evolução'],
  ['Histórico de saúde', 'history', 'Condições anteriores'],
  ['Medicamentos', 'medications', 'Medicamentos em uso'],
  ['Alergias', 'allergies', 'Alergias conhecidas'],
  ['Histórico familiar', 'family', 'Histórico familiar'],
  ['Atividade física', 'exercise', 'Atividade física'],
  ['Sono', 'sleep', 'Qualidade do sono'],
  ['Observações', 'notes', 'Observações adicionais']
];

// Proteger os textos inseridos pelo usuário
function escapeHTML(value) {
  return String(value || 'Não informado').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// Converter data para formato brasileiro
function formatDate(value) {
  if (!value) return 'Não informado';

  return new Date(value + 'T00:00:00')
    .toLocaleDateString('pt-BR');
}

// Gerar o resumo
form.addEventListener('submit', event => {
  event.preventDefault();

  const blocks = fields.map(([title, id]) => {

    let value = document.getElementById(id).value.trim();

    // Formatar os campos de data
    if (id === 'birth' || id === 'visitDate') {
      value = formatDate(value);
    }

    return `
      <div class="summary-item">
        <strong>${title}</strong>
        <span>${escapeHTML(value)}</span>
      </div>
    `;
  });

  summary.innerHTML = `
    <div class="summary-grid">
      ${blocks.join('')}
    </div>

    <p style="font-size:11px;color:#87949a;margin-top:18px">
      Documento gerado a partir das informações fornecidas.
      Deve ser revisado pelo profissional responsável.
    </p>
  `;

  // Mostrar resultado
  result.hidden = false;

  // Levar a tela até o resumo
  result.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
});

// Imprimir ou salvar como PDF
document.getElementById('printBtn')
  .addEventListener('click', () => {
    window.print();
  });

// Limpar também o resumo quando limpar o formulário
form.addEventListener('reset', () => {
  result.hidden = true;
});

// Preencher automaticamente a data do atendimento
document.getElementById('visitDate').valueAsDate =
  new Date();
