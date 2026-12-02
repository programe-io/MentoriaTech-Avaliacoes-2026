const STORAGE_KEY = "anamnese_fichas_v1";

const termosNegativos = ["nao", "não", "nenhum", "nenhuma", "sem alergias", "sem alergias conhecidas", "-"];

const seedFichas = [
  {
    id: "f1",
    nome: "Carlos Eduardo Mendes",
    nascimento: "1991-04-18",
    telefone: "(86) 99812-3344",
    especialidade: "Odontologia",
    emergencia: "Ana Mendes — (86) 99812-9988",
    queixa: "Sensibilidade ao frio no molar superior direito",
    condicoes: "Nenhuma",
    cirurgias: "Nenhuma",
    alergias: "Dipirona",
    medicamentos: "Nenhum",
    tabagismo: false,
    etilismo: false,
    atividadeFisica: true,
    gestante: false,
    atualizadoEm: "2026-12-01 14:20"
  }
];

let editandoId = null;

function loadFichas() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(seedFichas);
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(seedFichas);
  }
}

let fichas = loadFichas();

function saveFichas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fichas));
}

function nowFmt() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function temAlertaRelevante(texto) {
  if (!texto) return false;
  const limpo = texto.trim().toLowerCase();
  return limpo.length > 0 && !termosNegativos.includes(limpo);
}

function coletarAlertas(ficha) {
  const alertas = [];
  if (temAlertaRelevante(ficha.alergias)) alertas.push(`Alergia: ${ficha.alergias}`);
  if (temAlertaRelevante(ficha.medicamentos)) alertas.push(`Uso contínuo: ${ficha.medicamentos}`);
  if (temAlertaRelevante(ficha.condicoes)) alertas.push(`Condição: ${ficha.condicoes}`);
  if (ficha.gestante) alertas.push("Gestante / Lactante");
  if (ficha.tabagismo) alertas.push("Tabagismo");
  return alertas;
}

function atualizarBannerAlerta(ficha) {
  const banner = document.getElementById("resumo-alerta");
  const alertas = coletarAlertas(ficha);
  if (!alertas.length) {
    banner.classList.add("hidden");
    banner.textContent = "";
    return;
  }
  banner.classList.remove("hidden");
  banner.innerHTML = `<strong>Alertas identificados:</strong> ${alertas.join(" • ")}`;
}

function lerFormulario() {
  return {
    id: editandoId || crypto.randomUUID(),
    nome: document.getElementById("nome").value.trim(),
    nascimento: document.getElementById("nascimento").value,
    telefone: document.getElementById("telefone").value.trim(),
    especialidade: document.getElementById("especialidade").value,
    emergencia: document.getElementById("emergencia").value.trim(),
    queixa: document.getElementById("queixa").value.trim(),
    condicoes: document.getElementById("condicoes").value.trim(),
    cirurgias: document.getElementById("cirurgias").value.trim(),
    alergias: document.getElementById("alergias").value.trim(),
    medicamentos: document.getElementById("medicamentos").value.trim(),
    tabagismo: document.getElementById("tabagismo").checked,
    etilismo: document.getElementById("etilismo").checked,
    atividadeFisica: document.getElementById("atividade-fisica").checked,
    gestante: document.getElementById("gestante").checked,
    observacoes: document.getElementById("observacoes").value.trim(),
    atualizadoEm: nowFmt()
  };
}

function preencherFormulario(ficha) {
  editandoId = ficha.id;
  document.getElementById("status-edicao").textContent = `Editando ficha de ${ficha.nome}`;
  document.getElementById("nome").value = ficha.nome;
  document.getElementById("nascimento").value = ficha.nascimento;
  document.getElementById("telefone").value = ficha.telefone;
  document.getElementById("especialidade").value = ficha.especialidade;
  document.getElementById("emergencia").value = ficha.emergencia || "";
  document.getElementById("queixa").value = ficha.queixa;
  document.getElementById("condicoes").value = ficha.condicoes || "";
  document.getElementById("cirurgias").value = ficha.cirurgias || "";
  document.getElementById("alergias").value = ficha.alergias || "";
  document.getElementById("medicamentos").value = ficha.medicamentos || "";
  document.getElementById("tabagismo").checked = Boolean(ficha.tabagismo);
  document.getElementById("etilismo").checked = Boolean(ficha.etilismo);
  document.getElementById("atividade-fisica").checked = Boolean(ficha.atividadeFisica);
  document.getElementById("gestante").checked = Boolean(ficha.gestante);
  document.getElementById("observacoes").value = ficha.observacoes || "";
  document.getElementById("consentimento").checked = true;
  atualizarBannerAlerta(ficha);
}

function limparFormulario() {
  editandoId = null;
  document.getElementById("status-edicao").textContent = "Nova ficha";
  document.getElementById("form-anamnese").reset();
  atualizarBannerAlerta({});
}

function renderLista() {
  const termo = document.getElementById("busca-ficha").value.trim().toLowerCase();
  const container = document.getElementById("lista-fichas");

  const filtradas = fichas.filter(
    (f) =>
      !termo ||
      f.nome.toLowerCase().includes(termo) ||
      f.especialidade.toLowerCase().includes(termo)
  );

  if (!filtradas.length) {
    container.innerHTML = `<p class="muted">Nenhuma ficha encontrada.</p>`;
    return;
  }

  container.innerHTML = filtradas
    .map((f) => {
      const alertas = coletarAlertas(f);
      return `
        <article class="ficha-card">
          <div>
            <h3>${f.nome}</h3>
            <div class="muted">${f.especialidade} • Atualizada em ${f.atualizadoEm}</div>
          </div>
          <p>${f.queixa}</p>
          <div class="tags">
            ${alertas.map((a) => `<span class="tag alerta">${a}</span>`).join("")}
            ${!alertas.length ? `<span class="tag">Sem alertas críticos</span>` : ""}
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-action="abrir" data-id="${f.id}">Abrir / Editar</button>
            <button type="button" class="btn btn-danger btn-sm" data-action="excluir" data-id="${f.id}">Excluir</button>
          </div>
        </article>
      `;
    })
    .join("");
}

document.getElementById("form-anamnese").addEventListener("submit", (e) => {
  e.preventDefault();
  const ficha = lerFormulario();

  if (editandoId) {
    fichas = fichas.map((item) => (item.id === editandoId ? ficha : item));
  } else {
    fichas.unshift(ficha);
  }

  saveFichas();
  renderLista();
  atualizarBannerAlerta(ficha);

  const fb = document.getElementById("feedback");
  fb.textContent = "Ficha salva com sucesso.";
  fb.className = "feedback ok";
});

document.getElementById("form-anamnese").addEventListener("input", () => {
  atualizarBannerAlerta(lerFormulario());
});

document.getElementById("btn-nova-ficha").addEventListener("click", () => {
  limparFormulario();
  document.getElementById("feedback").textContent = "";
});

document.getElementById("btn-imprimir").addEventListener("click", () => {
  window.print();
});

document.getElementById("busca-ficha").addEventListener("input", renderLista);

document.getElementById("lista-fichas").addEventListener("click", (e) => {
  const { action, id } = e.target.dataset;
  if (!action || !id) return;

  if (action === "abrir") {
    const encontrada = fichas.find((f) => f.id === id);
    if (encontrada) {
      preencherFormulario(encontrada);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  } else if (action === "excluir") {
    fichas = fichas.filter((f) => f.id !== id);
    if (editandoId === id) limparFormulario();
    saveFichas();
    renderLista();
  }
});

renderLista();