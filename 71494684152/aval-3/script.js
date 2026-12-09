(function () {
  var KEY = "controle-imc.pacientes.v1";
  var mem = null;
  var state = { seeded: false, items: [] };
  var selectedId = null, editingId = null, pendingDel = null, pendingAll = false, delTimer = null, allTimer = null, toastTimer = null;

  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(n, d) { d = d === undefined ? 1 : d; return n.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  /* armazenamento local (conveniência deste navegador) */
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var d = JSON.parse(raw); if (d && Array.isArray(d.items)) { state = d; return; } }
    } catch (e) { if (mem) { state = mem; return; } }
    state = { seeded: true, items: seed() };
    save();
  }
  function save() {
    mem = state;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* segue em memória */ }
  }
  function seed() {
    var now = new Date().toISOString();
    return [
      { id: uid(), nome: "Marina Alves", idade: 34, peso: 62, altura: 1.68, obs: "", criado: now, ex: true },
      { id: uid(), nome: "Carlos Souza", idade: 45, peso: 94, altura: 1.75, obs: "Retorno em 30 dias", criado: now, ex: true },
      { id: uid(), nome: "Helena Barros", idade: 68, peso: 71, altura: 1.58, obs: "", criado: now, ex: true },
      { id: uid(), nome: "Pedro Lima", idade: 15, peso: 52, altura: 1.66, obs: "Acompanhar por percentil", criado: now, ex: true }
    ];
  }

  /* regras do IMC */
  function perfil(idade) { return idade < 18 ? "jovem" : idade >= 60 ? "idoso" : "adulto"; }
  var ADVICE = {
    low: "O IMC está abaixo da faixa adequada. Vale avaliar alimentação e estado geral de saúde com um profissional.",
    ok: "O IMC está na faixa considerada adequada. Manter alimentação equilibrada e atividade física regular ajuda a conservar esse resultado.",
    warn: "O IMC indica excesso de peso. Pequenas mudanças de alimentação e de rotina de exercícios já têm efeito sobre o risco cardiovascular.",
    high: "O IMC indica obesidade grau I. Recomenda-se acompanhamento profissional para definir metas de peso e hábitos.",
    sev: "O IMC indica obesidade em grau elevado, com maior risco para a saúde. Recomenda-se acompanhamento médico e nutricional.",
    na: "Em menores de 18 anos o IMC deve ser interpretado em curvas de percentil por idade e sexo, e não pela tabela de adultos."
  };
  function classify(imc, idade) {
    var p = perfil(idade);
    if (p === "jovem") return { label: "Avaliar por percentil", tone: "na", perfil: p };
    if (p === "idoso") {
      if (imc < 22) return { label: "Baixo peso", tone: "low", perfil: p };
      if (imc <= 27) return { label: "Peso adequado", tone: "ok", perfil: p };
      return { label: "Sobrepeso", tone: "warn", perfil: p };
    }
    if (imc < 18.5) return { label: "Abaixo do peso", tone: "low", perfil: p };
    if (imc < 25) return { label: "Peso normal", tone: "ok", perfil: p };
    if (imc < 30) return { label: "Sobrepeso", tone: "warn", perfil: p };
    if (imc < 35) return { label: "Obesidade grau I", tone: "high", perfil: p };
    if (imc < 40) return { label: "Obesidade grau II", tone: "sev", perfil: p };
    return { label: "Obesidade grau III", tone: "sev", perfil: p };
  }
  function compute(p) {
    var imc = Math.round(p.peso / (p.altura * p.altura) * 10) / 10;
    var c = classify(imc, p.idade);
    return { imc: imc, label: c.label, tone: c.tone, perfil: c.perfil };
  }
  function healthyRange(perfilNome) {
    if (perfilNome === "idoso") return { lo: 22, hi: 27 };
    if (perfilNome === "adulto") return { lo: 18.5, hi: 24.9 };
    return null;
  }

  /* leitura dos campos */
  function num(s) {
    var t = String(s).trim().replace(",", ".");
    if (!/^\d+(\.\d+)?$/.test(t)) return NaN;
    return parseFloat(t);
  }
  function readForm() {
    var nome = $("#nome").value.trim();
    var idade = num($("#idade").value);
    var peso = num($("#peso").value);
    var alt = num($("#altura").value);
    var obs = $("#obs").value.trim();
    var altura = isNaN(alt) ? NaN : (alt < 3 ? alt : alt / 100);
    return { nome: nome, idade: idade, peso: peso, altura: altura, obs: obs };
  }
  function validate(v) {
    if (!v.nome) return "Informe o nome do paciente.";
    if (isNaN(v.idade) || v.idade % 1 !== 0 || v.idade < 0 || v.idade > 120) return "Informe a idade em anos inteiros, entre 0 e 120.";
    if (isNaN(v.peso) || v.peso < 2 || v.peso > 400) return "Informe o peso em quilos, entre 2 e 400 (ex.: 68,5).";
    if (isNaN(v.altura) || v.altura < 0.5 || v.altura > 2.5) return "Informe a altura entre 50 e 250 cm (ex.: 168) ou entre 0,5 e 2,5 m (ex.: 1,68).";
    return "";
  }

  /* prévia ao digitar */
  function renderLive() {
    var v = readForm(), el = $("#live");
    var okIdade = !isNaN(v.idade) && v.idade >= 0 && v.idade <= 120 && v.idade % 1 === 0;
    var okPeso = !isNaN(v.peso) && v.peso >= 2 && v.peso <= 400;
    var okAlt = !isNaN(v.altura) && v.altura >= 0.5 && v.altura <= 2.5;
    if (okIdade && okPeso && okAlt) {
      var r = compute(v);
      el.className = "live";
      el.innerHTML = '<span>IMC</span> <strong class="num">' + fmt(r.imc) + '</strong> <span class="pill t-' + r.tone + '">' + esc(r.label) + "</span>";
    } else {
      el.className = "live muted";
      el.textContent = "Preencha idade, peso e altura para ver o IMC.";
    }
  }

  /* escala visual */
  function scaleHtml(r) {
    var segs, min = 14, max = 44;
    if (r.perfil === "adulto") {
      segs = [[14, 18.5, "low"], [18.5, 25, "ok"], [25, 30, "warn"], [30, 35, "high"], [35, 44, "sev"]];
    } else if (r.perfil === "idoso") {
      max = 38;
      segs = [[14, 22, "low"], [22, 27, "ok"], [27, 38, "warn"]];
    } else { return ""; }
    var span = max - min;
    var bar = segs.map(function (s) { return '<span class="t-' + s[2] + '" style="flex:' + (s[1] - s[0]) + ' 1 0"></span>'; }).join("");
    var ticks = segs.slice(1).map(function (s) {
      return '<span style="left:' + ((s[0] - min) / span * 100) + '%">' + fmt(s[0], s[0] % 1 ? 1 : 0) + "</span>";
    }).join("");
    var pos = Math.max(0, Math.min(100, (r.imc - min) / span * 100));
    return '<div class="scale"><div class="bar-wrap"><div class="bar" role="img" aria-label="Escala de IMC">' + bar + '</div><div class="marker" style="left:' + pos + '%"></div></div><div class="ticks">' + ticks + "</div></div>";
  }

  /* painel de resultado */
  function renderResult() {
    var el = $("#result");
    var p = state.items.filter(function (x) { return x.id === selectedId; })[0];
    if (!p) {
      el.innerHTML = '<h2>Resultado</h2><p class="muted">Cadastre um paciente ou escolha “Ver” na lista para mostrar o IMC, a faixa de peso saudável e a escala de classificação.</p>';
      return;
    }
    var r = compute(p);
    var hr = healthyRange(r.perfil);
    var faixa = "Não se aplica a menores de 18 anos", dif = "Não se aplica";
    if (hr) {
      var lo = hr.lo * p.altura * p.altura, hi = hr.hi * p.altura * p.altura;
      faixa = fmt(lo) + " a " + fmt(hi) + " kg";
      if (p.peso < lo) dif = "Ganhar cerca de " + fmt(lo - p.peso) + " kg para chegar à faixa";
      else if (p.peso > hi) dif = "Perder cerca de " + fmt(p.peso - hi) + " kg para chegar à faixa";
      else dif = "Peso dentro da faixa saudável";
    }
    var perfilTxt = r.perfil === "idoso" ? "Idoso (critério de Lipschitz)" : r.perfil === "jovem" ? "Menor de 18 anos" : "Adulto (critério da OMS)";
    el.className = "card t-" + r.tone;
    el.innerHTML =
      "<h2>Resultado</h2>" +
      '<div class="res-head"><div><div class="res-name">' + esc(p.nome) + '</div><div class="res-meta">' + p.idade + " anos · " + fmt(p.peso) + " kg · " + fmt(p.altura, 2) + " m</div></div>" +
      '<span class="pill">' + esc(r.label) + "</span></div>" +
      '<div style="margin-top:14px" class="res-imc">' + fmt(r.imc) + "<small>kg/m²</small></div>" +
      scaleHtml(r) +
      '<div class="facts"><div class="fact"><b>Faixa de peso saudável</b><span>' + faixa + '</span></div><div class="fact"><b>Para chegar à faixa</b><span>' + dif + "</span></div>" +
      '<div class="fact"><b>Critério aplicado</b><span>' + perfilTxt + "</span></div>" +
      '<div class="fact"><b>Observações</b><span>' + (p.obs ? esc(p.obs) : "Nenhuma") + "</span></div></div>" +
      '<p class="advice">' + ADVICE[r.tone] + "</p>" +
      '<p class="footnote">O IMC é um indicador de triagem e não substitui a avaliação de um profissional de saúde.</p>';
  }

  /* resumo */
  function renderStats() {
    var items = state.items, el = $("#stats");
    if (!items.length) {
      el.innerHTML = '<div class="stat" style="grid-column:1/-1"><div class="label">Resumo</div><p class="muted">Sem pacientes para resumir.</p></div>';
      return;
    }
    var rs = items.map(compute);
    var avg = rs.reduce(function (a, r) { return a + r.imc; }, 0) / rs.length;
    var okN = rs.filter(function (r) { return r.tone === "ok"; }).length;
    var counts = { low: 0, ok: 0, warn: 0, high: 0, sev: 0, na: 0 };
    rs.forEach(function (r) { counts[r.tone]++; });
    var names = { low: "Baixo peso", ok: "Adequado", warn: "Sobrepeso", high: "Obesidade I", sev: "Obesidade II e III", na: "Menores de 18" };
    var order = ["low", "ok", "warn", "high", "sev", "na"];
    var dist = order.filter(function (k) { return counts[k]; }).map(function (k) { return '<span class="t-' + k + '" style="flex:' + counts[k] + ' 1 0" title="' + names[k] + ": " + counts[k] + '"></span>'; }).join("");
    var leg = order.filter(function (k) { return counts[k]; }).map(function (k) { return '<span class="t-' + k + '"><i></i>' + names[k] + " <b class=\"num\">" + counts[k] + "</b></span>"; }).join("");
    el.innerHTML =
      '<div class="stat"><div class="label">Pacientes</div><div class="value">' + items.length + '</div><div class="sub">cadastrados neste navegador</div></div>' +
      '<div class="stat"><div class="label">IMC médio</div><div class="value">' + fmt(avg) + '</div><div class="sub">' + okN + " de " + items.length + " na faixa adequada (" + Math.round(okN / items.length * 100) + "%)</div></div>" +
      '<div class="stat"><div class="label">Distribuição</div><div class="dist">' + dist + '</div><div class="legend">' + leg + "</div></div>";
  }

  /* lista */
  function filtered() {
    var q = $("#busca").value.trim().toLowerCase(), f = $("#filtro").value, o = $("#ordem").value;
    var list = state.items.map(function (p) { return { p: p, r: compute(p) }; }).filter(function (x) {
      if (q && x.p.nome.toLowerCase().indexOf(q) === -1) return false;
      if (f !== "all" && x.r.tone !== f) return false;
      return true;
    });
    list.sort(function (a, b) {
      if (o === "nome") return a.p.nome.localeCompare(b.p.nome, "pt-BR");
      if (o === "imcdesc") return b.r.imc - a.r.imc;
      if (o === "imcasc") return a.r.imc - b.r.imc;
      if (o === "idade") return b.p.idade - a.p.idade;
      return a.p.criado < b.p.criado ? 1 : a.p.criado > b.p.criado ? -1 : 0;
    });
    return list;
  }
  function renderList() {
    var list = filtered(), tb = $("#rows");
    $("#count").textContent = list.length === state.items.length
      ? state.items.length + (state.items.length === 1 ? " paciente" : " pacientes")
      : list.length + " de " + state.items.length + " pacientes";
    if (!list.length) {
      tb.innerHTML = '<tr><td colspan="7" class="empty">' + (state.items.length ? "Nenhum paciente corresponde à busca ou ao filtro." : "Nenhum paciente cadastrado. Preencha o formulário para adicionar o primeiro.") + "</td></tr>";
    } else {
      tb.innerHTML = list.map(function (x) {
        var p = x.p, r = x.r, armed = pendingDel === p.id;
        return '<tr class="' + (p.id === selectedId ? "sel" : "") + '"><td><div class="pname">' + esc(p.nome) + (p.ex ? '<span class="tag">exemplo</span>' : "") + "</div>" + (p.obs ? '<div class="pobs">' + esc(p.obs) + "</div>" : "") + "</td>" +
          '<td class="n num">' + p.idade + '</td><td class="n num">' + fmt(p.peso) + ' kg</td><td class="n num">' + fmt(p.altura, 2) + ' m</td>' +
          '<td class="n num t-' + r.tone + '" style="color:var(--c);font-weight:500">' + fmt(r.imc) + '</td>' +
          '<td><span class="pill t-' + r.tone + '">' + esc(r.label) + "</span></td>" +
          '<td><div class="rowact"><button type="button" class="small" data-act="ver" data-id="' + p.id + '">Ver</button>' +
          '<button type="button" class="small" data-act="editar" data-id="' + p.id + '">Editar</button>' +
          '<button type="button" class="small danger' + (armed ? " armed" : "") + '" data-act="apagar" data-id="' + p.id + '">' + (armed ? "Confirmar" : "Apagar") + "</button></div></td></tr>";
      }).join("");
    }
    var b = $("#btnTodos");
    b.textContent = pendingAll ? "Confirmar: apagar todos" : "Apagar todos";
    b.className = "small danger" + (pendingAll ? " armed" : "");
    b.disabled = !state.items.length;
  }
  function renderAll() { renderResult(); renderStats(); renderList(); }

  /* avisos */
  function toast(msg) {
    var s = $("#toastMsg");
    s.textContent = msg; s.className = "on";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { s.className = ""; }, 2600);
  }
  function showError(msg) { var e = $("#erro"); e.textContent = msg; e.hidden = !msg; }

  /* formulário */
  function resetForm() {
    ["nome", "idade", "peso", "altura", "obs"].forEach(function (id) { $("#" + id).value = ""; });
    editingId = null;
    $("#formTitle").textContent = "Novo paciente";
    $("#btnSalvar").textContent = "Cadastrar e calcular";
    $("#btnCancelar").hidden = true;
    $("#editNote").hidden = true;
    showError("");
    renderLive();
  }
  $("#form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var v = readForm(), err = validate(v);
    showError(err);
    if (err) return;
    if (editingId) {
      var p = state.items.filter(function (x) { return x.id === editingId; })[0];
      if (p) { p.nome = v.nome; p.idade = v.idade; p.peso = v.peso; p.altura = v.altura; p.obs = v.obs; p.ex = false; selectedId = p.id; }
      toast("Alterações salvas");
    } else {
      var id = uid();
      state.items.push({ id: id, nome: v.nome, idade: v.idade, peso: v.peso, altura: v.altura, obs: v.obs, criado: new Date().toISOString(), ex: false });
      selectedId = id;
      toast("Paciente cadastrado");
    }
    save(); resetForm(); renderAll();
    $("#nome").focus();
  });
  $("#btnLimpar").addEventListener("click", resetForm);
  $("#btnCancelar").addEventListener("click", resetForm);
  ["nome", "idade", "peso", "altura"].forEach(function (id) { $("#" + id).addEventListener("input", renderLive); });

  /* ações da tabela */
  $("#rows").addEventListener("click", function (ev) {
    var btn = ev.target.closest("button[data-act]");
    if (!btn) return;
    var id = btn.getAttribute("data-id"), act = btn.getAttribute("data-act");
    var p = state.items.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    if (act === "ver") { selectedId = id; renderResult(); renderList(); $("#result").scrollIntoView({ block: "nearest" }); }
    if (act === "editar") {
      editingId = id; selectedId = id;
      $("#nome").value = p.nome; $("#idade").value = String(p.idade);
      $("#peso").value = String(p.peso).replace(".", ",");
      $("#altura").value = String(Math.round(p.altura * 100));
      $("#obs").value = p.obs || "";
      $("#formTitle").textContent = "Editar paciente";
      $("#btnSalvar").textContent = "Salvar alterações";
      $("#btnCancelar").hidden = false;
      $("#editNote").hidden = false;
      $("#editNote").textContent = "Editando o cadastro de " + p.nome + ".";
      showError(""); renderLive(); renderResult(); renderList();
      $("#form").scrollIntoView({ block: "start" });
      $("#nome").focus();
    }
    if (act === "apagar") {
      if (pendingDel === id) {
        clearTimeout(delTimer); pendingDel = null;
        state.items = state.items.filter(function (x) { return x.id !== id; });
        if (selectedId === id) selectedId = null;
        if (editingId === id) resetForm();
        save(); renderAll(); toast("Paciente removido");
      } else {
        pendingDel = id; renderList();
        clearTimeout(delTimer);
        delTimer = setTimeout(function () { pendingDel = null; renderList(); }, 3500);
      }
    }
  });
  $("#btnTodos").addEventListener("click", function () {
    if (!state.items.length) return;
    if (pendingAll) {
      clearTimeout(allTimer); pendingAll = false;
      state.items = []; selectedId = null;
      if (editingId) resetForm();
      save(); renderAll(); toast("Todos os pacientes foram removidos");
    } else {
      pendingAll = true; renderList();
      clearTimeout(allTimer);
      allTimer = setTimeout(function () { pendingAll = false; renderList(); }, 3500);
    }
  });

  /* busca, filtro, ordenação */
  ["busca", "filtro", "ordem"].forEach(function (id) { $("#" + id).addEventListener("input", renderList); });

  /* exportar CSV (copiar) */
  function csvCell(s) { return '"' + String(s).replace(/"/g, '""') + '"'; }
  $("#btnCsv").addEventListener("click", function () {
    if (!state.items.length) { toast("Não há pacientes para copiar"); return; }
    var head = ["Nome", "Idade", "Peso (kg)", "Altura (m)", "IMC", "Classificação", "Cadastro", "Observações"].map(csvCell).join(";");
    var lines = state.items.map(function (p) {
      var r = compute(p);
      return [p.nome, p.idade, fmt(p.peso), fmt(p.altura, 2), fmt(r.imc), r.label, new Date(p.criado).toLocaleDateString("pt-BR"), p.obs || ""].map(csvCell).join(";");
    });
    var text = [head].concat(lines).join("\n");
    var done = function () { toast("CSV copiado para a área de transferência"); };
    var fallback = function () {
      $("#csvwrap").hidden = false;
      var ta = $("#csvbox"); ta.value = text; ta.focus(); ta.select();
      toast("Selecione o texto abaixo e copie");
    };
    try { navigator.clipboard.writeText(text).then(done, fallback); } catch (e) { fallback(); }
  });
  $("#btnFechaCsv").addEventListener("click", function () { $("#csvwrap").hidden = true; });

  load();
  selectedId = state.items.length ? state.items[0].id : null;
  renderLive();
  renderAll();
})();