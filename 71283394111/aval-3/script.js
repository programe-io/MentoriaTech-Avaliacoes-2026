document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('anamneseForm');
  const reportOutput = document.getElementById('relatorioOutput');
  const btnLimpar = document.getElementById('btnLimpar');
  const btnImprimir = document.getElementById('btnImprimir');

  // Submissão do formulário e geração do relatório
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Captura dos valores
    const nome = document.getElementById('nome').value.trim();
    const idade = document.getElementById('idade').value;
    const cargo = document.getElementById('cargo').value.trim();
    const tipoExame = document.getElementById('tipoExame').value;
    const aptidao = document.getElementById('aptidao').value;
    const observacoes = document.getElementById('observacoes').value.trim();

    // Captura dos checkboxes marcados
    const condicoesMarcadas = Array.from(
      document.querySelectorAll('input[name="condicao"]:checked')
    ).map(cb => cb.value);

    // Definição da classe visual da badge de aptidão
    let badgeClass = 'badge-apto';
    if (aptidao.includes('restrições')) badgeClass = 'badge-restricao';
    if (aptidao.includes('Inapto')) badgeClass = 'badge-inapto';

    // Lógica de recomendação automática para o RH
    let recomendacaoRH = 'Nenhuma ação corretiva imediata necessária. Seguir fluxo padrão.';
    if (condicoesMarcadas.includes('Problemas Ortopédicos / Coluna')) {
      recomendacaoRH = 'Atenção Ergonômica: Avaliar posto de trabalho e mobiliário do colaborador.';
    }
    if (aptidao === 'Inapto temporariamente') {
      recomendacaoRH = 'Bloquear integração/atividades e encaminhar para acompanhamento médico.';
    }

    // Data atual formatada
    const dataAtual = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Montagem do HTML do Relatório
    reportOutput.classList.remove('empty-state');
    reportOutput.innerHTML = `
      <div class="relatorio-doc">
        <h3>Parecer Técnico de Saúde Ocupacional (RH)</h3>
        <div class="relatorio-item"><strong>Data de Emissão:</strong> ${dataAtual}</div>
        <div class="relatorio-item"><strong>Colaborador:</strong> ${nome} (${idade} anos)</div>
        <div class="relatorio-item"><strong>Cargo / Setor:</strong> ${cargo}</div>
        <div class="relatorio-item"><strong>Natureza do Exame:</strong> ${tipoExame}</div>
        <hr style="margin: 12px 0; border: 0; border-top: 1px solid #e2e8f0;">
        
        <div class="relatorio-item">
          <strong>Condições Relatadas:</strong><br>
          ${condicoesMarcadas.length > 0 ? condicoesMarcadas.join(', ') : 'Nenhuma condição clínica relatada.'}
        </div>

        <div class="relatorio-item">
          <strong>Status de Aptidão:</strong> 
          <span class="badge ${badgeClass}">${aptidao}</span>
        </div>

        <div class="relatorio-item">
          <strong>Diretriz Automática ao RH:</strong><br>
          <em>${recomendacaoRH}</em>
        </div>

        <div class="relatorio-item">
          <strong>Observações Adicionais:</strong><br>
          ${observacoes || 'Sem observações registradas.'}
        </div>

        <div class="assinatura">
          Documento gerado eletronicamente para controle interno de Recursos Humanos.
        </div>
      </div>
    `;

    // Habilita o botão de impressão
    btnImprimir.disabled = false;
  });

  // Botão Limpar
  btnLimpar.addEventListener('click', () => {
    form.reset();
    reportOutput.classList.add('empty-state');
    reportOutput.innerHTML = '<p>Preencha a ficha ao lado e clique em <strong>"Gerar Relatório de RH"</strong> para visualizar o documento oficial.</p>';
    btnImprimir.disabled = true;
  });

  // Botão Imprimir
  btnImprimir.addEventListener('click', () => {
    window.print();
  });
});