(function(){
  var KEY = "tarefas-v1", THEME = "tarefas-tema";
  var tarefas = [], filtro = "todas", editando = null, catFiltro = "";
  var $ = function(id){ return document.getElementById(id); };
  var ordem = { alta: 0, media: 1, baixa: 2 };

  function carregar(){
    try { var raw = localStorage.getItem(KEY); if (raw) tarefas = JSON.parse(raw) || []; } catch(e){ tarefas = []; }
    try { var t = localStorage.getItem(THEME); if (t) document.documentElement.setAttribute("data-theme", t); } catch(e){}
  }
  function salvar(){ try { localStorage.setItem(KEY, JSON.stringify(tarefas)); } catch(e){} }

  function hojeISO(){ var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
  function fmt(iso){ var p = iso.split("-"); return p[2] + "/" + p[1]; }
  function esc(s){ return s.replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }

  function render(){
    var q = $("busca").value.trim().toLowerCase();
    var hoje = hojeISO();
    var cats = [];
    tarefas.forEach(function(t){ if (t.cat && cats.indexOf(t.cat) < 0) cats.push(t.cat); });
    cats.sort();
    if (catFiltro && cats.indexOf(catFiltro) < 0) catFiltro = "";
    $("chips").innerHTML = cats.length ? ['<button data-cat="" aria-pressed="' + (!catFiltro) + '">Todas as categorias</button>'].concat(cats.map(function(c){
      return '<button data-cat="' + esc(c) + '" aria-pressed="' + (catFiltro === c) + '">' + esc(c) + '</button>';
    })).join("") : "";
    $("cats").innerHTML = cats.map(function(c){ return '<option value="' + esc(c) + '">'; }).join("");
    var vis = tarefas.filter(function(t){
      if (filtro === "pendentes" && t.feita) return false;
      if (filtro === "concluidas" && !t.feita) return false;
      if (catFiltro && t.cat !== catFiltro) return false;
      return !q || t.titulo.toLowerCase().indexOf(q) > -1;
    }).sort(function(a,b){
      if (a.feita !== b.feita) return a.feita ? 1 : -1;
      if (a.prazo && b.prazo && a.prazo !== b.prazo) return a.prazo < b.prazo ? -1 : 1;
      if (!!a.prazo !== !!b.prazo) return a.prazo ? -1 : 1;
      return ordem[a.prio] - ordem[b.prio];
    });

    var html = vis.map(function(t){
      var atrasada = t.prazo && !t.feita && t.prazo < hoje;
      var meta = (t.cat ? '<span class="tag">' + esc(t.cat) + '</span> · ' : "") + "Prioridade " + t.prio.replace("media","média");
      if (t.prazo) meta += " · " + (atrasada ? '<span class="late">atrasada, ' + fmt(t.prazo) + '</span>' : "prazo " + fmt(t.prazo));
      var corpo = editando === t.id
        ? '<input class="edit" value="' + esc(t.titulo) + '" data-edit="' + t.id + '" aria-label="Editar tarefa">'
        : '<span class="t" data-ed="' + t.id + '" title="Clique para editar">' + esc(t.titulo) + '</span>';
      return '<li class="' + (t.feita ? "done" : "") + '" data-p="' + t.prio + '">' +
        '<input type="checkbox" data-c="' + t.id + '"' + (t.feita ? " checked" : "") + ' aria-label="Concluir">' +
        '<div class="body">' + corpo + '<span class="meta">' + meta + '</span></div>' +
        '<button class="del" data-d="' + t.id + '" aria-label="Excluir tarefa">×</button></li>';
    }).join("");

    $("lista").innerHTML = html || '<div class="empty">' +
      (tarefas.length ? "Nenhuma tarefa nesse filtro." : "Nenhuma tarefa ainda. Escreva a primeira acima e toque em Adicionar.") + '</div>';

    var total = tarefas.length, feitas = tarefas.filter(function(t){ return t.feita; }).length;
    $("barra").style.width = (total ? Math.round(feitas / total * 100) : 0) + "%";
    $("resumo").textContent = total ? feitas + " de " + total + " concluídas (" + Math.round(feitas / total * 100) + "%)" : "Sem tarefas por enquanto";
    $("contagem").textContent = (total - feitas) + (total - feitas === 1 ? " pendente" : " pendentes");

    var ed = document.querySelector(".edit");
    if (ed) { ed.focus(); ed.setSelectionRange(ed.value.length, ed.value.length); }
  }

  function adicionar(){
    var v = $("titulo").value.trim();
    if (!v) { $("titulo").focus(); return; }
    tarefas.push({ id: Date.now() + Math.random().toString(36).slice(2,6), titulo: v, prio: $("prio").value, prazo: $("prazo").value, cat: $("cat").value.trim(), feita: false });
    $("titulo").value = ""; $("prazo").value = "";
    salvar(); render(); $("titulo").focus();
  }

  function achar(id){ return tarefas.filter(function(t){ return t.id === id; })[0]; }

  function terminarEdicao(input, salvarMudanca){
    var t = achar(input.getAttribute("data-edit"));
    var v = input.value.trim();
    if (salvarMudanca && t && v) t.titulo = v;
    editando = null; salvar(); render();
  }

  $("add").addEventListener("click", adicionar);
  $("titulo").addEventListener("keydown", function(e){ if (e.key === "Enter") adicionar(); });
  $("busca").addEventListener("input", render);

  document.querySelector(".tabs").addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return;
    filtro = b.getAttribute("data-f");
    document.querySelectorAll(".tabs button").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    render();
  });

  $("chips").addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return;
    catFiltro = b.getAttribute("data-cat"); render();
  });

  $("lista").addEventListener("change", function(e){
    var id = e.target.getAttribute("data-c"); if (!id) return;
    achar(id).feita = e.target.checked; salvar(); render();
  });
  $("lista").addEventListener("click", function(e){
    var d = e.target.getAttribute("data-d");
    if (d) { tarefas = tarefas.filter(function(t){ return t.id !== d; }); salvar(); render(); return; }
    var ed = e.target.getAttribute("data-ed");
    if (ed) { editando = ed; render(); }
  });
  $("lista").addEventListener("keydown", function(e){
    if (!e.target.classList.contains("edit")) return;
    if (e.key === "Enter") terminarEdicao(e.target, true);
    if (e.key === "Escape") terminarEdicao(e.target, false);
  });
  $("lista").addEventListener("focusout", function(e){
    if (e.target.classList && e.target.classList.contains("edit") && editando) terminarEdicao(e.target, true);
  });

  $("limpar").addEventListener("click", function(){
    tarefas = tarefas.filter(function(t){ return !t.feita; }); salvar(); render();
  });

  $("tema").addEventListener("click", function(){
    var root = document.documentElement;
    var atual = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var novo = atual === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", novo);
    try { localStorage.setItem(THEME, novo); } catch(e){}
  });

  $("hoje").textContent = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  carregar(); render();
})();