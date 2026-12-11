JavaScript
function calcularIMC(peso, altura) {
  return peso / (altura * altura);
\}

function obterInformacoesIMC(imc) {
  if (imc < 18.5) {
    return {
      classificacao: "Abaixo do peso",
      classeSelo: "selo-baixo",
      informacoes:
        "O IMC está abaixo de 18,5 kg/m². Esse resultado pode indicar baixo aporte calórico, perda de peso involuntária ou necessidade de avaliação nutricional e clínica para investigar possíveis deficiências ou condições associadas."
    \};
  \}

  if (imc < 25) {
    return {
      classificacao: "Peso adequado",
      classeSelo: "selo-adequado",
      informacoes:
        "O IMC está na faixa de 18,5 a 24,9 kg/m², considerada de referência para adultos. Manter alimentação equilibrada, hidratação e prática regular de atividade física ajuda a preservar esse quadro."
    \};
  \}

  if (imc < 30) {
    return {
      classificacao: "Sobrepeso",
      classeSelo: "selo-sobrepeso",
      informacoes:
        "O IMC situa-se entre 25,0 e 29,9 kg/m², indicando excesso de peso em relação à estatura. Mudanças graduais nos hábitos alimentares e na rotina de exercícios costumam favorecer o controle do peso e a prevenção de riscos metabólicos."
    \};
  \}

  if (imc < 35) {
    return {
      classificacao: "Obesidade Grau I",
      classeSelo: "selo-obesidade1",
      informacoes:
        "O IMC está entre 30,0 e 34,9 kg/m². Nessa faixa, há maior atenção para fatores como pressão arterial, glicemia e lipídios; o acompanhamento médico e nutricional auxilia na definição de metas seguras."
    \};
  \}

  return {
    classificacao: "Obesidade Grau II / III",
    classeSelo: "selo-obesidade2",
    informacoes:
      "O IMC é igual ou superior a 35,0 kg/m². Recomenda-se acompanhamento multiprofissional contínuo para avaliar a saúde geral do paciente, eventuais comorbidades e estratégias de cuidado adequadas."
  \};
\}

function formatarNumero(valor, casas) {
  return valor.toFixed(casas).replace(".", ",");
\}

const form = document.getElementById("formPaciente");
const btnLimpar = document.getElementById("btnLimpar");
const msgErro = document.getElementById("msgErro");
const painelResultado = document.getElementById("painelResultado");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  msgErro.textContent = "";

  const nome = document.getElementById("nomePaciente").value.trim();
  const peso = parseFloat(document.getElementById("pesoPaciente").value.replace(",", "."));
  const altura = parseFloat(document.getElementById("alturaPaciente").value.replace(",", "."));

  if (nome.length < 2) {
    msgErro.textContent = "Digite o nome do paciente.";
    painelResultado.classList.remove("ativo");
    return;
  \}

  if (!Number.isFinite(peso) || peso <= 0 || peso > 500) {
    msgErro.textContent = "Digite um peso válido em kg (maior que 0).";
    painelResultado.classList.remove("ativo");
    return;
  \}

  if (!Number.isFinite(altura) || altura < 0.4 || altura > 2.6) {
    msgErro.textContent = "Digite uma altura válida em metros (ex.: 1.75).";
    painelResultado.classList.remove("ativo");
    return;
  \}

  const imc = calcularIMC(peso, altura);
  const dados = obterInformacoesIMC(imc);

  const pesoMin = formatarNumero(18.5 * altura * altura, 1);
  const pesoMax = formatarNumero(24.9 * altura * altura, 1);

  document.getElementById("exibirNome").textContent = nome;
  document.getElementById("exibirMedidas").textContent =
    `Peso: \${formatarNumero(peso, 1)\} kg · Altura: \${formatarNumero(altura, 2)\} m`;
  document.getElementById("exibirImc").textContent = formatarNumero(imc, 1);

  const selo = document.getElementById("exibirClassificacao");
  selo.textContent = dados.classificacao;
  selo.className = `selo \${dados.classeSelo\}`;

  document.getElementById("exibirInformacoes").textContent = dados.informacoes;
  document.getElementById("exibirPesoFaixa").textContent =
    `Peso de referência para IMC entre 18,5 e 24,9 nessa altura: \${pesoMin\} kg a \${pesoMax\} kg.`;

  painelResultado.classList.add("ativo");
\});

btnLimpar.addEventListener("click", () => {
  form.reset();
  msgErro.textContent = "";
  painelResultado.classList.remove("ativo");
  document.getElementById("nomePaciente").focus();
\});$0