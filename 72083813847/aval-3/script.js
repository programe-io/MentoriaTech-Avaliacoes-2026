// ============ SELETORES ============
const form = document.getElementById('anamneseForm');
const toast = document.getElementById('toast');
const inputNascimento = document.getElementById('nascimento');
const inputIdade = document.getElementById('idade');
const inputTelefone = document.getElementById('telefone');
const btnLimpar = document.getElementById('btnLimpar');
const btnExportar = document.getElementById('btnExportar');

const STORAGE_KEY = 'fichaAnamnese';

// ============ TOAST ============
function showToast(msg, type = 'success') {
  toast.textContent = msg;
    toast.className = `toast ${type} show`;
      setTimeout(() => toast.classList.remove('show'), 3000);
      }

      // ============ CÁLCULO DE IDADE ============
      function calcularIdade() {
        if (!inputNascimento.value) {
            inputIdade.value = '';
                return;
                  }
                    const nasc = new Date(inputNascimento.value);
                      const hoje = new Date();
                        let idade = hoje.getFullYear() - nasc.getFullYear();
                          const mes = hoje.getMonth() - nasc.getMonth();
                            if (mes < 0 || (mes === 0 && hoje.getDate() < nasc.getDate())) idade--;
                              inputIdade.value = `${idade} anos`;
                              }

                              inputNascimento.addEventListener('change', calcularIdade);

                              // ============ MÁSCARA DE TELEFONE ============
                              inputTelefone.addEventListener('input', (e) => {
                                let v = e.target.value.replace(/\D/g, '').slice(0, 11);
                                  if (v.length > 6) {
                                      v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
                                        } else if (v.length > 2) {
                                            v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
                                              } else if (v.length > 0) {
                                                  v = `(${v}`;
                                                    }
                                                      e.target.value = v;
                                                      });

                                                      // ============ VALIDAÇÃO ============
                                                      function validateField(field) {
                                                        const errorSpan = document.querySelector(`[data-error="${field.name}"]`);
                                                          let msg = '';

                                                            if (field.required && !field.value.trim()) {
                                                                msg = 'Campo obrigatório';
                                                                  } else if (field.name === 'telefone' && field.value) {
                                                                      const digits = field.value.replace(/\D/g, '');
                                                                          if (digits.length < 10) msg = 'Telefone inválido';
                                                                            } else if (field.name === 'nascimento' && field.value) {
                                                                                const nasc = new Date(field.value);
                                                                                    if (nasc > new Date()) msg = 'Data não pode ser futura';
                                                                                      }

                                                                                        if (errorSpan) errorSpan.textContent = msg;
                                                                                          field.classList.toggle('invalid', !!msg);
                                                                                            return !msg;
                                                                                            }

                                                                                            form.querySelectorAll('input[required], select[required], textarea[required]')
                                                                                              .forEach(field => {
                                                                                                  field.addEventListener('blur', () => validateField(field));
                                                                                                      field.addEventListener('input', () => {
                                                                                                            if (field.classList.contains('invalid')) validateField(field);
                                                                                                                });
                                                                                                                  });

                                                                                                                  // ============ COLETAR DADOS ============
                                                                                                                  function coletarDados() {
                                                                                                                    const fd = new FormData(form);
                                                                                                                      const dados = {};

                                                                                                                        fd.forEach((val, key) => {
                                                                                                                            if (key === 'doencas') {
                                                                                                                                  if (!dados.doencas) dados.doencas = [];
                                                                                                                                        dados.doencas.push(val);
                                                                                                                                            } else {
                                                                                                                                                  dados[key] = val;
                                                                                                                                                      }
                                                                                                                                                        });

                                                                                                                                                          dados.idade = inputIdade.value;
                                                                                                                                                            dados.dataRegistro = new Date().toLocaleString('pt-BR');
                                                                                                                                                              return dados;
                                                                                                                                                              }

                                                                                                                                                              // ============ SALVAR ============
                                                                                                                                                              form.addEventListener('submit', (e) => {
                                                                                                                                                                e.preventDefault();

                                                                                                                                                                  const requiredFields = form.querySelectorAll('[required]');
                                                                                                                                                                    let allValid = true;

                                                                                                                                                                      requiredFields.forEach(f => {
                                                                                                                                                                          if (!validateField(f)) allValid = false;
                                                                                                                                                                            });

                                                                                                                                                                              if (!allValid) {
                                                                                                                                                                                  showToast('⚠️ Corrija os campos destacados', 'error');
                                                                                                                                                                                      return;
                                                                                                                                                                                        }

                                                                                                                                                                                          const dados = coletarDados();
                                                                                                                                                                                            localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
                                                                                                                                                                                              showToast('✅ Ficha salva com sucesso!');
                                                                                                                                                                                              });

                                                                                                                                                                                              // ============ LIMPAR ============
                                                                                                                                                                                              btnLimpar.addEventListener('click', () => {
                                                                                                                                                                                                if (!confirm('Deseja realmente limpar todos os campos?')) return;

                                                                                                                                                                                                  form.reset();
                                                                                                                                                                                                    inputIdade.value = '';
                                                                                                                                                                                                      document.querySelectorAll('.error').forEach(e => e.textContent = '');
                                                                                                                                                                                                        document.querySelectorAll('.invalid').forEach(e => e.classList.remove('invalid'));
                                                                                                                                                                                                          localStorage.removeItem(STORAGE_KEY);
                                                                                                                                                                                                            showToast('🗑️ Ficha limpa', 'error');
                                                                                                                                                                                                            });

                                                                                                                                                                                                            // ============ EXPORTAR TXT ============
                                                                                                                                                                                                            btnExportar.addEventListener('click', () => {
                                                                                                                                                                                                              const dados = coletarDados();

                                                                                                                                                                                                                if (!dados.nome) {
                                                                                                                                                                                                                    showToast('Preencha pelo menos o nome do paciente', 'error');
                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                          }

                                                                                                                                                                                                                            const linha = '='.repeat(50);
                                                                                                                                                                                                                              let texto = `${linha}\n`;
                                                                                                                                                                                                                                texto += `      FICHA DE ANAMNESE\n`;
                                                                                                                                                                                                                                  texto += `${linha}\n\n`;
                                                                                                                                                                                                                                    texto += `Registrado em: ${dados.dataRegistro}\n\n`;

                                                                                                                                                                                                                                      texto += `👤 DADOS PESSOAIS\n${'-'.repeat(50)}\n`;
                                                                                                                                                                                                                                        texto += `Nome: ${dados.nome || '—'}\n`;
                                                                                                                                                                                                                                          texto += `Nascimento: ${dados.nascimento || '—'}\n`;
                                                                                                                                                                                                                                            texto += `Idade: ${dados.idade || '—'}\n`;
                                                                                                                                                                                                                                              texto += `Sexo: ${dados.sexo || '—'}\n`;
                                                                                                                                                                                                                                                texto += `Telefone: ${dados.telefone || '—'}\n`;
                                                                                                                                                                                                                                                  texto += `Endereço: ${dados.endereco || '—'}\n`;
                                                                                                                                                                                                                                                    texto += `Profissão: ${dados.profissao || '—'}\n\n`;

                                                                                                                                                                                                                                                      texto += `💬 QUEIXA PRINCIPAL\n${'-'.repeat(50)}\n`;
                                                                                                                                                                                                                                                        texto += `${dados.queixa || '—'}\n\n`;

                                                                                                                                                                                                                                                          texto += `📖 HISTÓRICO DE SAÚDE\n${'-'.repeat(50)}\n`;
                                                                                                                                                                                                                                                            texto += `Doenças: ${(dados.doencas || []).join(', ') || 'Nenhuma'}\n`;
                                                                                                                                                                                                                                                              texto += `Medicamentos: ${dados.medicamentos || '—'}\n`;
                                                                                                                                                                                                                                                                texto += `Cirurgias: ${dados.cirurgias || '—'}\n`;
                                                                                                                                                                                                                                                                  texto += `Histórico familiar: ${dados.historicoFamiliar || '—'}\n\n`;

                                                                                                                                                                                                                                                                    texto += `🏃 HÁBITOS DE VIDA\n${'-'.repeat(50)}\n`;
                                                                                                                                                                                                                                                                      texto += `Fuma: ${dados.fuma || '—'}\n`;
                                                                                                                                                                                                                                                                        texto += `Álcool: ${dados.alcool || '—'}\n`;
                                                                                                                                                                                                                                                                          texto += `Atividade física: ${dados.atividade || '—'}\n`;
                                                                                                                                                                                                                                                                            texto += `Sono: ${dados.sono || '—'}\n\n`;

                                                                                                                                                                                                                                                                              texto += `📝 OBSERVAÇÕES\n${'-'.repeat(50)}\n`;
                                                                                                                                                                                                                                                                                texto += `${dados.observacoes || '—'}\n\n`;
                                                                                                                                                                                                                                                                                  texto += `${linha}\n`;

                                                                                                                                                                                                                                                                                    const blob = new Blob([texto], { type: 'text/plain;charset=utf-8' });
                                                                                                                                                                                                                                                                                      const url = URL.createObjectURL(blob);
                                                                                                                                                                                                                                                                                        const a = document.createElement('a');
                                                                                                                                                                                                                                                                                          a.href = url;
                                                                                                                                                                                                                                                                                            a.download = `anamnese_${dados.nome.replace(/\s+/g, '_')}_${Date.now()}.txt`;
                                                                                                                                                                                                                                                                                              a.click();
                                                                                                                                                                                                                                                                                                URL.revokeObjectURL(url);

                                                                                                                                                                                                                                                                                                  showToast('📥 Ficha exportada!');
                                                                                                                                                                                                                                                                                                  });

                                                                                                                                                                                                                                                                                                  // ============ RESTAURAR AO CARREGAR ============
                                                                                                                                                                                                                                                                                                  window.addEventListener('load', () => {
                                                                                                                                                                                                                                                                                                    const salvo = localStorage.getItem(STORAGE_KEY);
                                                                                                                                                                                                                                                                                                      if (!salvo) return;

                                                                                                                                                                                                                                                                                                        try {
                                                                                                                                                                                                                                                                                                            const dados = JSON.parse(salvo);

                                                                                                                                                                                                                                                                                                                Object.keys(dados).forEach(key => {
                                                                                                                                                                                                                                                                                                                      const el = form.elements[key];
                                                                                                                                                                                                                                                                                                                            if (!el) return;

                                                                                                                                                                                                                                                                                                                                  if (key === 'doencas' && Array.isArray(dados.doencas)) {
                                                                                                                                                                                                                                                                                                                                          dados.doencas.forEach(v => {
                                                                                                                                                                                                                                                                                                                                                    const cb = form.querySelector(`input[name="doencas"][value="${v}"]`);
                                                                                                                                                                                                                                                                                                                                                              if (cb) cb.checked = true;
                                                                                                                                                                                                                                                                                                                                                                      });
                                                                                                                                                                                                                                                                                                                                                                            } else if (typeof el.value !== 'undefined' && key !== 'idade' && key !== 'dataRegistro') {
                                                                                                                                                                                                                                                                                                                                                                                    el.value = dados[key];
                                                                                                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                                                                                                              });

                                                                                                                                                                                                                                                                                                                                                                                                  if (dados.idade) inputIdade.value = dados.idade;
                                                                                                                                                                                                                                                                                                                                                                                                      showToast('📂 Ficha anterior restaurada');
                                                                                                                                                                                                                                                                                                                                                                                                        } catch (e) {
                                                                                                                                                                                                                                                                                                                                                                                                            console.warn('Erro ao restaurar ficha', e);
                                                                                                                                                                                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                                                                                                                                                                                              });