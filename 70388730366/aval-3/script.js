// ============================================================================
// VARIÁVEIS GLOBAIS E ELEMENTOS DO DOM
// ============================================================================
const CHAVE_STORAGE = "ficha_anamnese_pacientes";

const formPaciente = document.getElementById("form-paciente");
const tabelaPacientes = document.getElementById("tabela-pacientes");
const divMensagensErro = document.getElementById("mensagens-erro");
const btnLimparDados = document.getElementById("btn-limpar-dados");

let pacientes = [];
let proximoCodigo = 1;

// ============================================================================
// FUNÇÕES DA PARTE 1 (Cálculo, Classificação e Formatação)
// ============================================================================
function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25.0) return "Peso normal";
  if (imc < 30.0) return "Sobrepeso";
  if (imc < 35.0) return "Obesidade Grau I";
  if (imc < 40.0) return "Obesidade Grau II";
  return "Obesidade Grau III";
}

function obterClasseBadge(classificacao) {
  if (classificacao === "Peso normal") return "badge-normal";
  if (classificacao === "Abaixo do peso" || classificacao === "Sobrepeso") return "badge-alerta";
  return "badge-perigo";
}

// 3. Formatação da altura, peso e IMC
function formatarPeso(peso) {
  return `${peso.toFixed(1).replace(".", ",")} kg`;
}

function formatarAltura(altura) {
  return `${altura.toFixed(2).replace(".", ",")} m`;
}

function formatarIMC(imc) {
  return imc.toFixed(2).replace(".", ",");
}

// ============================================================================
// 2, 4 e 5. CRIAÇÃO DE LINHA E RENDERIZAÇÃO DA TABELA
// ============================================================================
function criarLinha(pessoa) {
  const tr = document.createElement("tr");

  // Constantes exigidas na etapa 2
  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);
  const classeBadge = obterClasseBadge(classificacao);

  tr.innerHTML = `
    <td>#${String(pessoa.codigo).padStart(3, "0")}</td>
    <td><strong>${pessoa.nome}</strong></td>
    <td>${pessoa.idade} anos</td>
    <td>${formatarPeso(pessoa.peso)}</td>
    <td>${formatarAltura(pessoa.altura)}</td>
    <td><strong>${formatarIMC(imc)}</strong></td>
    <td><span class="badge ${classeBadge}">${classificacao}</span></td>
  `;

  return tr;
}

function render() {
  tabelaPacientes.innerHTML = "";

  if (pacientes.length === 0) {
    tabelaPacientes.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; color: #64748b;">
          Nenhum paciente cadastrado ainda.
        </td>
      </tr>
    `;
    return;
  }

  pacientes.forEach((pessoa) => {
    const linha = criarLinha(pessoa);
    tabelaPacientes.appendChild(linha);
  });
}

// ============================================================================
// 6. CAPTURA DOS DADOS DO FORMULÁRIO
// ============================================================================
function obterDadosFormulario() {
  return {
    nome: document.getElementById("nome").value.trim(),
    idade: parseInt(document.getElementById("idade").value, 10),
    peso: parseFloat(document.getElementById("peso").value),
    altura: parseFloat(document.getElementById("altura").value)
  };
}

// ============================================================================
// 9 e 10. VALIDAÇÃO E MENSAGENS DE ERRO
// ============================================================================
function validarDados(dados) {
  const erros = [];

  if (!dados.nome || dados.nome.length < 2) {
    erros.push("O nome deve ter pelo menos 2 caracteres.");
  }

  if (isNaN(dados.idade) || dados.idade <= 0 || dados.idade > 130) {
    erros.push("Informe uma idade válida (entre 1 e 130 anos).");
  }

  if (isNaN(dados.peso) || dados.peso <= 0 || dados.peso > 500) {
    erros.push("Informe um peso válido em kg (ex: 70.5).");
  }

  if (isNaN(dados.altura) || dados.altura < 0.4 || dados.altura > 2.6) {
    erros.push("Informe uma altura válida em metros (ex: 1.75).");
  }

  return erros;
}

function exibirErros(erros) {
  divMensagensErro.innerHTML = "";
  const ul = document.createElement("ul");

  erros.forEach((erro) => {
    const li = document.createElement("li");
    li.textContent = erro;
    ul.appendChild(li);
  });

  divMensagensErro.appendChild(ul);
  divMensagensErro.classList.remove("oculto");
}

function limparErros() {
  divMensagensErro.innerHTML = "";
  divMensagensErro.classList.add("oculto");
}

// ============================================================================
// 12, 13 e 14. LOCALSTORAGE E AJUSTE DO CONTADOR DE CÓDIGO
// ============================================================================
function salvarNoStorage() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pacientes));
}

function atualizarContadorCodigo() {
  if (pacientes.length === 0) {
    proximoCodigo = 1;
    return;
  }
  // Garante que o próximo código seja sempre maior que o maior código existente
  const maiorCodigo = Math.max(...pacientes.map((p) => p.codigo));
  proximoCodigo = maiorCodigo + 1;
}

function carregarDoStorage() {
  const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
  if (dadosSalvos) {
    pacientes = JSON.parse(dadosSalvos);
    atualizarContadorCodigo();
  }
}

// ============================================================================
// 7, 8, 11 e 15. ADIÇÃO DE PESSOA E INTEGRAÇÃO FINAL
// ============================================================================
function adicionarPessoa(dados) {
  const novaPessoa = {
    codigo: proximoCodigo,
    nome: dados.nome,
    idade: dados.idade,
    peso: dados.peso,
    altura: dados.altura
  };

  pacientes.push(novaPessoa);
  proximoCodigo++;

  salvarNoStorage();
  render();
}

formPaciente.addEventListener("submit", function (evento) {
  evento.preventDefault();
  limparErros();

  const dados = obterDadosFormulario();
  const erros = validarDados(dados);

  if (erros.length > 0) {
    exibirErros(erros);
    return;
  }

  adicionarPessoa(dados);
  formPaciente.reset();
  document.getElementById("nome").focus();
});

btnLimparDados.addEventListener("click", function () {
  if (pacientes.length === 0) return;

  if (confirm("Deseja realmente apagar todos os registros salvos?")) {
    pacientes = [];
    localStorage.removeItem(CHAVE_STORAGE);
    atualizarContadorCodigo();
    limparErros();
    render();
  }
});

// Inicialização da aplicação ao abrir a página
function iniciarAplicacao() {
  carregarDoStorage();
  render();
}

iniciarAplicacao();