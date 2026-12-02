const CHAVE = "fichaAnamnese";

const form = document.getElementById("formAnamnese");
const mensagem = document.getElementById("mensagem");

const campo = id => document.getElementById(id);

// ---------- Máscaras ----------
campo("cpf").addEventListener("input", function () {
  let v = this.value.replace(/\D/g, "").slice(0, 11);
  v = v.replace(/(\d{3})(\d)/, "$1.$2");
  v = v.replace(/(\d{3})(\d)/, "$1.$2");
  v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  this.value = v;
});

campo("telefone").addEventListener("input", function () {
  let v = this.value.replace(/\D/g, "").slice(0, 11);
  v = v.replace(/^(\d{2})(\d)/, "($1) $2");
  v = v.replace(/(\d{5})(\d{1,4})$/, "$1-$2");
  this.value = v;
});

// ---------- Validação de CPF ----------
function cpfValido(cpf) {
  cpf = cpf.replace(/\D/g, "");
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;

  for (let t = 9; t < 11; t++) {
    let soma = 0;
    for (let i = 0; i < t; i++) {
      soma += Number(cpf[i]) * (t + 1 - i);
    }
    const digito = ((soma * 10) % 11) % 10;
    if (digito !== Number(cpf[t])) return false;
  }
  return true;
}

// ---------- Idade ----------
campo("nascimento").addEventListener("change", function () {
  if (!this.value) {
    campo("idade").value = "";
    return;
  }
  const nasc = new Date(this.value + "T00:00:00");
  const hoje = new Date();
  let idade = hoje.getFullYear() - nasc.getFullYear();
  const m = hoje.getMonth() - nasc.getMonth();
  if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--;
  campo("idade").value = idade >= 0 ? idade + " anos" : "";
});

// ---------- IMC ----------
function calcularIMC() {
  const peso = parseFloat(campo("peso").value);
  const altura = parseFloat(campo("altura").value);

  if (!peso || !altura) {
    campo("imc").value = "";
    return;
  }

  const imc = peso / (altura * altura);
  let classe = "Obesidade";
  if (imc < 18.5) classe = "Abaixo do peso";
  else if (imc < 25) classe = "Peso normal";
  else if (imc < 30) classe = "Sobrepeso";

  campo("imc").value = `${imc.toFixed(1)} (${classe})`;
}

campo("peso").addEventListener("input", calcularIMC);
campo("altura").addEventListener("input", calcularIMC);

// ---------- Campos condicionais (Sim/Não) ----------
const condicionais = [
  { nome: "cirurgia", box: "boxCirurgia", input: "cirurgiaDetalhe" },
  { nome: "familiar", box: "boxFamiliar", input: "familiarDetalhe" },
  { nome: "alergia", box: "boxAlergia", input: "alergiaDetalhe" },
  { nome: "medicamento", box: "boxMedicamento", input: "medicamentoDetalhe" }
];

function atualizarCondicionais() {
  condicionais.forEach(c => {
    const marcado = document.querySelector(`input[name="${c.nome}"]:checked`);
    const mostrar = marcado && marcado.value === "Sim";
    campo(c.box).hidden = !mostrar;
    if (!mostrar) campo(c.input).value = "";
  });
}

condicionais.forEach(c => {
  document.querySelectorAll(`input[name="${c.nome}"]`).forEach(r => {
    r.addEventListener("change", atualizarCondicionais);
  });
});

// ---------- Mensagens ----------
function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + tipo;
  mensagem.hidden = false;
  mensagem.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ---------- Validação do formulário ----------
function validar() {
  const erros = [];
  document.querySelectorAll(".erro").forEach(el => el.classList.remove("erro"));

  const obrigatorios = ["nome", "nascimento", "sexo", "cpf", "telefone", "queixa"];
  obrigatorios.forEach(id => {
    if (!campo(id).value.trim()) {
      campo(id).classList.add("erro");
      erros.push(id);
    }
  });

  if (campo("cpf").value && !cpfValido(campo("cpf").value)) {
    campo("cpf").classList.add("erro");
    erros.push("cpf inválido");
  }

  if (campo("telefone").value.replace(/\D/g, "").length < 10) {
    campo("telefone").classList.add("erro");
    erros.push("telefone");
  }

  const email = campo("email").value.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    campo("email").classList.add("erro");
    erros.push("email");
  }

  if (!campo("termo").checked) {
    erros.push("termo");
  }

  return erros;
}

// ---------- Coleta de dados ----------
function coletarDados() {
  const radio = nome => document.querySelector(`input[name="${nome}"]:checked`).value;

  return {
    nome: campo("nome").value.trim(),
    nascimento: campo("nascimento").value,
    sexo: campo("sexo").value,
    cpf: campo("cpf").value,
    telefone: campo("telefone").value,
    email: campo("email").value.trim(),
    profissao: campo("profissao").value.trim(),
    peso: campo("peso").value,
    altura: campo("altura").value,
    queixa: campo("queixa").value.trim(),
    tempoSintomas: campo("tempoSintomas").value.trim(),
    doencas: Array.from(document.querySelectorAll('input[name="doenca"]:checked')).map(c => c.value),
    outrasDoencas: campo("outrasDoencas").value.trim(),
    cirurgia: radio("cirurgia"),
    cirurgiaDetalhe: campo("cirurgiaDetalhe").value.trim(),
    familiar: radio("familiar"),
    familiarDetalhe: campo("familiarDetalhe").value.trim(),
    alergia: radio("alergia"),
    alergiaDetalhe: campo("alergiaDetalhe").value.trim(),
    medicamento: radio("medicamento"),
    medicamentoDetalhe: campo("medicamentoDetalhe").value.trim(),
    fuma: campo("fuma").value,
    alcool: campo("alcool").value,
    atividade: campo("atividade").value,
    sono: campo("sono").value,
    observacoes: campo("observacoes").value.trim(),
    dataPreenchimento: new Date().toLocaleString("pt-BR")
  };
}

// ---------- Preencher a partir de dados salvos ----------
function preencher(d) {
  const simples = ["nome", "nascimento", "sexo", "cpf", "telefone", "email", "profissao",
    "peso", "altura", "queixa", "tempoSintomas", "outrasDoencas", "cirurgiaDetalhe",
    "familiarDetalhe", "alergiaDetalhe", "medicamentoDetalhe", "fuma", "alcool",
    "atividade", "sono", "observacoes"];

  simples.forEach(id => { campo(id).value = d[id] || campo(id).value; });

  document.querySelectorAll('input[name="doenca"]').forEach(c => {
    c.checked = (d.doencas || []).includes(c.value);
  });

  ["cirurgia", "familiar", "alergia", "medicamento"].forEach(nome => {
    const r = document.querySelector(`input[name="${nome}"][value="${d[nome]}"]`);
    if (r) r.checked = true;
  });

  campo("nascimento").dispatchEvent(new Event("change"));
  calcularIMC();
  atualizarCondicionais();
}

// ---------- Envio ----------
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const erros = validar();
  if (erros.length > 0) {
    mostrarMensagem("Revise os campos destacados e aceite o termo de ciência.", "falha");
    return;
  }

  localStorage.setItem(CHAVE, JSON.stringify(coletarDados()));
  mostrarMensagem("Ficha salva com sucesso neste navegador!", "ok");
});

// ---------- Imprimir ----------
campo("btnImprimir").addEventListener("click", () => window.print());

// ---------- Limpar ----------
campo("btnLimpar").addEventListener("click", function () {
  if (!confirm("Deseja limpar todos os campos e a ficha salva?")) return;
  form.reset();
  localStorage.removeItem(CHAVE);
  document.querySelectorAll(".erro").forEach(el => el.classList.remove("erro"));
  campo("idade").value = "";
  campo("imc").value = "";
  atualizarCondicionais();
  mensagem.hidden = true;
});

// ---------- Início: carregar ficha salva ----------
const salvo = localStorage.getItem(CHAVE);
if (salvo) {
  try {
    preencher(JSON.parse(salvo));
  } catch (erro) {
    localStorage.removeItem(CHAVE);
  }
}