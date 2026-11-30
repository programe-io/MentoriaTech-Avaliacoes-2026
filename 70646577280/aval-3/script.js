
/**
 * anamnese.js
 * Funções auxiliares da ficha de anamnese.
 */

// Coleta os dados do formulário
function coletarAnamnese(formulario) {
  const dados = {};

  formulario.querySelectorAll("input, textarea, select").forEach(campo => {
    if (!campo.id || campo.type === "checkbox") return;

    dados[campo.id] = campo.value.trim();
  });

  // Coleta os sintomas marcados
  dados.sintomas = Array.from(
    formulario.querySelectorAll('input[name="sintomas"]:checked')
  ).map(campo => campo.value);

  return dados;
}

// Validação básica
function validarAnamnese(dados) {
  const erros = [];

  if (!dados.nome) {
    erros.push("O nome do paciente é obrigatório.");
  }

  if (!dados.nascimento) {
    erros.push("A data de nascimento é obrigatória.");
  }

  if (!dados.queixa) {
    erros.push("A queixa principal é obrigatória.");
  }

  if (dados.nascimento) {
    const nascimento = new Date(`${dados.nascimento}T00:00:00`);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (Number.isNaN(nascimento.getTime())) {
      erros.push("A data de nascimento é inválida.");
    } else if (nascimento > hoje) {
      erros.push("A data de nascimento não pode ser futura.");
    }
  }

  return erros;
}

// Limpa os dados do formulário
function limparAnamnese(formulario) {
  formulario.reset();
}
