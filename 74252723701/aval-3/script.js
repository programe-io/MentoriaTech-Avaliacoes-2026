
(() => {
  "use strict";

  const KEY = "ficha_anamnese_app_v3";
  const form = document.getElementById("anamneseForm");
  const records = document.getElementById("records");
  const search = document.getElementById("searchInput");
  const saveButton = document.getElementById("saveBtn");

  let fichas = loadRecords();
  let editingId = null;

  function loadRecords() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.error("Erro ao carregar fichas:", error);
      return [];
    }
  }

  function saveRecords() {
    try {
      localStorage.setItem(KEY, JSON.stringify(fichas));
      return true;
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Não foi possível salvar. Verifique o armazenamento do navegador.");
      return false;
    }
  }

  function readForm() {
    const data = {};
    new FormData(form).forEach((value, key) => {
      data[key] = String(value).trim();
    });
    return data;
  }

  function resetForm() {
    form.reset();
    editingId = null;
    saveButton.textContent = "Salvar ficha";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = readForm();

    if (!data.nome || !data.queixa) {
      alert("Preencha o nome completo e a queixa principal.");
      return;
    }

    if (editingId) {
      fichas = fichas.map(item =>
        item.id === editingId ? { ...item, data } : item
      );
    } else {
      const id = Date.now().toString(36) +
        Math.random().toString(36).slice(2);

      fichas.unshift({ id, data });
    }

    if (!saveRecords()) return;

    resetForm();
    render();
    alert("Ficha salva com sucesso!");
  });

  function makeButton(label, className, handler) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.className = className;
    button.addEventListener("click", handler);
    return button;
  }

  function editRecord(id) {
    const item = fichas.find(record => record.id === id);
    if (!item) return;

    Object.entries(item.data).forEach(([key, value]) => {
      const field = form.elements.namedItem(key);
      if (field) field.value = value || "";
    });

    editingId = id;
    saveButton.textContent = "Atualizar ficha";

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function deleteRecord(id) {
    const item = fichas.find(record => record.id === id);

    if (!item || !confirm("Excluir a ficha de " + item.data.nome + "?")) {
      return;
    }

    fichas = fichas.filter(record => record.id !== id);

    if (!saveRecords()) return;

    if (editingId === id) resetForm();

    render();
  }

  function printRecord(id) {
    const item = fichas.find(record => record.id === id);
    if (!item) return;

    const previousData = readForm();
    const previousId = editingId;

    Object.entries(item.data).forEach(([key, value]) => {
      const field = form.elements.namedItem(key);
      if (field) field.value = value || "";
    });

    window.print();

    Object.entries(previousData).forEach(([key, value]) => {
      const field = form.elements.namedItem(key);
      if (field) field.value = value || "";
    });

    editingId = previousId;
    saveButton.textContent = previousId
      ? "Atualizar ficha"
      : "Salvar ficha";
  }

  function render() {
    const term = search.value
      .trim()
      .toLocaleLowerCase("pt-BR");

    const matches = fichas.filter(item =>
      (item.data.nome || "")
        .toLocaleLowerCase("pt-BR")
        .includes(term)
    );

    records.replaceChildren();

    if (matches.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = fichas.length
        ? "Nenhum paciente encontrado."
        : "Nenhuma ficha cadastrada.";

      records.appendChild(empty);
      return;
    }

    matches.forEach(item => {
      const row = document.createElement("div");
      row.className = "record";

      const info = document.createElement("div");

      const name = document.createElement("strong");
      name.textContent = item.data.nome || "Paciente sem nome";

      const date = document.createElement("small");
      date.textContent =
        "Atendimento: " +
        (item.data.dataAtendimento || "Não informado");

      info.append(name, date);

      const actions = document.createElement("div");
      actions.className = "recordActions";

      actions.append(
        makeButton("Editar", "", () => editRecord(item.id)),
        makeButton("Imprimir", "", () => printRecord(item.id)),
        makeButton("Excluir", "danger", () => deleteRecord(item.id))
      );

      row.append(info, actions);
      records.appendChild(row);
    });
  }

  document.getElementById("newBtn")
    .addEventListener("click", resetForm);

  document.getElementById("clearBtn")
    .addEventListener("click", () => {
      if (confirm("Limpar os campos preenchidos?")) {
        resetForm();
      }
    });

  document.getElementById("printBtn")
    .addEventListener("click", () => window.print());

  search.addEventListener("input", render);

  render();
})();
