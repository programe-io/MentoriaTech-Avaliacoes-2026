(function () {
"use strict";

const projeto = {"slug": "equipes-do-mutirao", "modo": "capacidade", "aba": "", "coluna": "", "exemplo": "Organizar a bancada de apoio"};

function esc(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, letra => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[letra]);
}

function texto(valor, minimo, maximo) {
  const escrito = String(valor ?? "").trim();
  if (escrito.length < minimo || escrito.length > maximo) {
    throw new Error("Informe um texto de " + minimo + " a " + maximo + " caracteres.");
  }
  return escrito;
}

function numero(valor, minimo, maximo, inteiro = false) {
  const escrito = String(valor ?? "").trim();
  const n = /^\d+(?:[.,]\d+)?$/.test(escrito) ? Number(escrito.replace(",", ".")) : NaN;
  if (!Number.isFinite(n) || n < minimo || n > maximo || (inteiro && !Number.isInteger(n))) {
    throw new Error("Informe um número " + (inteiro ? "inteiro " : "") + "entre " + minimo + " e " + maximo + ".");
  }
  return n;
}

function buscar(lista, id, nome = "Registro") {
  const item = lista.find(x => x.id === Number(id));
  if (!item) throw new Error(nome + " não encontrado.");
  return item;
}

function hoje() {
  const agora = new Date();
  return [agora.getFullYear(), agora.getMonth() + 1, agora.getDate()]
    .map((valor, i) => String(valor).padStart(i === 0 ? 4 : 2, "0")).join("-");
}

function dataISO(valor) {
  const objeto = new Date(valor + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor) || !Number.isFinite(objeto.getTime())
      || objeto.toISOString().slice(0, 10) !== valor || valor < "1900-01-01") {
    throw new Error("Informe uma data válida.");
  }
  return valor;
}

function moeda(valor) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(valor);
}

function decimal(valor, casas = 1) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

function normalizar(valor) {
  return String(valor).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function campo(nome, rotulo, opcoes = {}) {
  const { tipo = "text", valor = "", requerido = true, limite, dica } = opcoes;
  return `<label>${esc(rotulo)}<input name="${nome}" type="${tipo}" value="${esc(valor)}"
    ${requerido ? "required" : ""} ${limite ? 'maxlength="' + limite + '"' : ""}
    ${dica ? 'placeholder="' + esc(dica) + '"' : ""}></label>`;
}

function seletor(nome, rotulo, opcoes, escolhido = "") {
  return `<label>${esc(rotulo)}<select name="${nome}">${opcoes.map(([id, label]) =>
    `<option value="${esc(id)}" ${String(id) === String(escolhido) ? "selected" : ""}>${esc(label)}</option>`).join("")}</select></label>`;
}

function form(acao, titulo, campos, botao) {
  return `<section class="painel"><h2>${esc(titulo)}</h2>
    <form data-form="${acao}"><div class="grade campos">${campos}</div>
    <button type="submit">${esc(botao)}</button></form></section>`;
}

function acao(acao, id, rotulo, pergunta = "") {
  return `<button type="button" class="secundario" data-acao="${acao}" data-id="${esc(id)}"
    ${pergunta ? ' data-confirmar="' + esc(pergunta) + '"' : ""}>${esc(rotulo)}</button>`;
}

function painel(titulo, conteudo) {
  return `<section class="painel"><h2>${esc(titulo)}</h2>${conteudo}</section>`;
}

function tabela(colunas, linhas) {
  if (!linhas.length) return '<p class="vazio">Nenhum resultado nesta seção.</p>';
  return `<div class="rolagem" tabindex="0" aria-label="Tabela" role="region"><table><thead><tr>${colunas.map(c =>
    `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${linhas.map(linha =>
    "<tr>" + linha.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("")}</tbody></table></div>`;
}

function busca(termo, rotulo) {
  return `<form class="busca" data-form="buscar">${campo("termo", rotulo, { valor: termo, requerido: false })}
    <button type="submit">Buscar</button></form>`;
}

function metricas(celulas) {
  return '<dl class="metricas">' + celulas.map(([rotulo, valor]) =>
    "<div><dt>" + esc(rotulo) + "</dt><dd>" + esc(valor) + "</dd></div>").join("") + "</dl>";
}

function criarProjeto(config) {
  const modo = config.modo;
  const abas = { quadro: "Quadro de trabalho", cadastro: "Cadastro e ajustes", historico: "Histórico" };
  const iniciarEstado = () => ({ versao: 1, ultimo: 0, tarefas: [], historico: [] });
  const prioridades = [[1, "1 — Alta"], [2, "2 — Média"], [3, "3 — Baixa"]];
  const etapas = { fila: "A fazer", andamento: "Em andamento", revisao: "Em revisão", feito: "Concluída" };
  const equipes = [["azul", "Equipe Azul"], ["verde", "Equipe Verde"], ["laranja", "Equipe Laranja"]];
  const equipe = id => equipes.find(x => x[0] === id)?.[1];
  const capacidade = { azul: 2, verde: 1, laranja: 2 };

  function anotar(estado, tarefa, evento, nota = "") {
    estado.historico.push({ data: hoje(), id: tarefa.id, titulo: tarefa.titulo, evento, nota });
  }

  function executar(estado, tipo, dados) {
    if (tipo === "cadastrar") {
      const tarefa = {
        id: ++estado.ultimo,
        titulo: texto(dados.titulo, 5, 75),
        prioridade: numero(dados.prioridade, 1, 3, true),
        etapa: "fila",
        ativo: true,
        prazo: dataISO(dados.prazo),
        responsavel: modo === "capacidade" ? equipe(dados.responsavel) : texto(dados.responsavel, 2, 45),
        equipe: modo === "capacidade" ? dados.responsavel : "",
        dependeDe: null
      };
      if (!tarefa.responsavel) throw new Error("Selecione uma equipe válida.");
      estado.tarefas.push(tarefa);
      anotar(estado, tarefa, "Tarefa cadastrada");
      return "Tarefa #" + tarefa.id + " criada.";
    }

    const tarefa = buscar(estado.tarefas, dados.id, "Tarefa");
    if (tipo === "prioridade") {
      const anterior = tarefa.prioridade;
      tarefa.prioridade = numero(dados.prioridade, 1, 3, true);
      anotar(estado, tarefa, "Prioridade atualizada", anterior + " → " + tarefa.prioridade);
      return "Prioridade atualizada.";
    }
    if (tipo === "dependencia" && modo === "dependencia") {
      if (tarefa.etapa !== "fila") throw new Error("A dependência só muda enquanto a tarefa estiver a fazer.");
      let anterior = dados.dependeDe ? buscar(estado.tarefas, dados.dependeDe, "Pré-requisito") : null;
      const primeira = anterior;
      while (anterior) {
        if (anterior.id === tarefa.id) throw new Error("Essa dependência geraria um ciclo.");
        anterior = anterior.dependeDe ? buscar(estado.tarefas, anterior.dependeDe) : null;
      }
      tarefa.dependeDe = primeira ? primeira.id : null;
      anotar(estado, tarefa, "Dependência ajustada", primeira ? "Requer tarefa #" + primeira.id : "Sem pré-requisito");
      return "Pré-requisito atualizado.";
    }
    if (tipo === "arquivar") {
      if (tarefa.etapa !== "fila" || estado.tarefas.some(x => x.dependeDe === tarefa.id)) {
        throw new Error("Somente tarefas a fazer e sem dependentes podem ser removidas.");
      }
      estado.tarefas = estado.tarefas.filter(x => x.id !== tarefa.id);
      anotar(estado, tarefa, "Tarefa removida");
      return "Tarefa removida. O histórico foi mantido.";
    }
    if (tipo === "iniciar" && tarefa.etapa === "fila") {
      if (tarefa.dependeDe && buscar(estado.tarefas, tarefa.dependeDe).ativo) {
        throw new Error("Conclua a tarefa #" + tarefa.dependeDe + " antes de iniciar esta.");
      }
      if (modo === "capacidade" && estado.tarefas.filter(x =>
        x.equipe === tarefa.equipe && x.etapa === "andamento").length >= capacidade[tarefa.equipe]) {
        throw new Error("A equipe atingiu o limite de tarefas em andamento.");
      }
      tarefa.etapa = "andamento";
      anotar(estado, tarefa, "Trabalho iniciado");
      return "Tarefa em andamento.";
    }
    if (tipo === "revisar" && modo === "aprovacao" && tarefa.etapa === "andamento") {
      tarefa.etapa = "revisao";
      anotar(estado, tarefa, "Enviada para revisão");
      return "Tarefa aguardando revisão.";
    }
    if (tipo === "decidir" && modo === "aprovacao" && tarefa.etapa === "revisao") {
      const nota = texto(dados.nota, 5, 160);
      if (dados.decisao === "ajustes") {
        tarefa.etapa = "andamento";
        anotar(estado, tarefa, "Ajustes solicitados", nota);
        return "Tarefa devolvida para ajustes.";
      }
      if (dados.decisao !== "aprovar") throw new Error("Selecione uma decisão válida.");
      tarefa.etapa = "feito";
      tarefa.ativo = false;
      anotar(estado, tarefa, "Aprovada e concluída", nota);
      return "Tarefa aprovada.";
    }
    if (tipo === "concluir" && modo !== "aprovacao" && tarefa.etapa === "andamento") {
      tarefa.etapa = "feito";
      tarefa.ativo = false;
      anotar(estado, tarefa, "Tarefa concluída");
      return "Tarefa concluída.";
    }
    if (tipo === "escalar" && modo === "prazo" && tarefa.ativo) {
      if (tarefa.prazo >= hoje()) throw new Error("Somente chamados vencidos podem ser escalados.");
      if (tarefa.escalada) throw new Error("O chamado já foi escalado.");
      tarefa.prioridade = 1;
      tarefa.escalada = true;
      anotar(estado, tarefa, "Chamado escalado", "Prioridade ajustada para 1");
      return "Chamado escalado.";
    }
    throw new Error("Ação indisponível na etapa atual.");
  }

  function exibir(estado, aba, termo) {
    const tarefas = estado.tarefas;
    const opcoes = tarefas.map(tarefa => [tarefa.id, "#" + tarefa.id + " · " + tarefa.titulo]);
    if (aba === "historico") {
      return painel("Eventos do quadro", tabela(["Data", "Tarefa", "Evento", "Nota"],
        estado.historico.slice().reverse().map(x => [x.data, "#" + x.id + " · " + esc(x.titulo), esc(x.evento), esc(x.nota)])));
    }
    if (aba === "cadastro") {
      const responsavel = modo === "capacidade" ? seletor("responsavel", "Equipe", equipes)
        : campo("responsavel", "Responsável fictício");
      const cadastro = form("cadastrar", "Nova tarefa", campo("titulo", "Título", { limite: 75, dica: config.exemplo })
        + seletor("prioridade", "Prioridade", prioridades, 2) + responsavel
        + campo("prazo", "Prazo", { tipo: "date", valor: hoje() }), "Cadastrar");
      if (!tarefas.length) return cadastro;
      const prioridade = form("prioridade", "Alterar prioridade", seletor("id", "Tarefa", opcoes)
        + seletor("prioridade", "Nova prioridade", prioridades), "Aplicar");
      const naFila = tarefas.filter(x => x.etapa === "fila");
      const dependencia = modo === "dependencia" && naFila.length
        ? form("dependencia", "Definir pré-requisito", seletor("id", "Tarefa", naFila.map(x => [x.id, x.titulo]))
          + seletor("dependeDe", "Executar depois de", [["", "Sem pré-requisito"], ...opcoes]), "Salvar dependência") : "";
      return cadastro + prioridade + dependencia;
    }

    const visiveis = tarefas.filter(x => normalizar("#" + x.id + " " + x.titulo + " " + x.responsavel).includes(normalizar(termo)))
      .sort((a, b) => a.prioridade - b.prioridade || a.prazo.localeCompare(b.prazo) || a.id - b.id);
    const fluxo = Object.entries(etapas).filter(([id]) => id !== "revisao" || modo === "aprovacao");
    const colunas = fluxo.map(([etapa, rotulo]) => {
      const lista = visiveis.filter(x => x.etapa === etapa);
      const cartoes = lista.map(x => {
        let controles = "";
        if (etapa === "fila") controles = acao("iniciar", x.id, "Iniciar")
          + acao("arquivar", x.id, "Remover", "Remover esta tarefa da fila?");
        if (etapa === "andamento") controles = modo === "aprovacao"
          ? acao("revisar", x.id, "Enviar para revisão") : acao("concluir", x.id, "Concluir");
        const atraso = x.prazo < hoje() && x.ativo;
        if (modo === "prazo" && atraso && !x.escalada) controles += acao("escalar", x.id, "Escalar");
        const depend = x.dependeDe ? " · requer #" + x.dependeDe : "";
        return `<article class="cartao"><small>#${x.id} · Prioridade ${x.prioridade}${x.escalada ? " · Escalada" : ""}</small>
          <h3>${esc(x.titulo)}</h3><p>${esc(x.responsavel)}</p><small>${atraso ? "Vencida em " : "Prazo "}${x.prazo}${depend}</small>
          <div class="acoes">${controles}</div></article>`;
      }).join("");
      return `<section class="coluna"><h3>${rotulo} · ${lista.length}</h3>${cartoes}</section>`;
    }).join("");
    const revisao = tarefas.filter(x => x.etapa === "revisao");
    const extra = modo === "aprovacao" && revisao.length
      ? form("decidir", "Decisão de revisão", seletor("id", "Tarefa", revisao.map(x => [x.id, x.titulo]))
        + seletor("decisao", "Resultado", [["aprovar", "Aprovar"], ["ajustes", "Pedir ajustes"]])
        + campo("nota", "Parecer", { limite: 160 }), "Registrar decisão") : "";
    const carga = modo === "capacidade" ? painel("Limites de trabalho por equipe", metricas(equipes.map(([id, nome]) => [
      nome, tarefas.filter(x => x.equipe === id && x.etapa === "andamento").length + " / " + capacidade[id]
    ]))) : "";
    return carga + painel("Situação das tarefas", metricas([["Pendentes", tarefas.filter(x => x.ativo).length],
      ["Concluídas", tarefas.filter(x => !x.ativo).length],
      ["Vencidas em aberto", tarefas.filter(x => x.ativo && x.prazo < hoje()).length]]))
      + painel("Quadro", busca(termo, "Título, responsável ou código") + '<div class="colunas">' + colunas + "</div>") + extra;
  }

  return { abas, iniciarEstado, exibir, executar };
}

if (typeof document === "undefined" && typeof module !== "undefined") {
  module.exports = criarProjeto(projeto);
}

(function () {
  if (typeof document === "undefined") return;

  function iniciar() {
    const app = document.querySelector("#projeto-avaliacao");
    if (!app || app.dataset.ativo) return;
    app.dataset.ativo = "sim";
    const corpo = app.querySelector("#conteudo");
    const aviso = app.querySelector("#aviso");
    const nav = app.querySelector("nav");
    const dialogo = app.querySelector("dialog");
    const chave = "avaliacao-nova-" + projeto.slug;
    const { abas, iniciarEstado, exibir, executar } = criarProjeto(projeto);
    let estado = iniciarEstado();
    let aba = Object.keys(abas)[0];
    let filtro = "";
    let pendente = null;
    try {
      const salvo = JSON.parse(localStorage.getItem(chave));
      if (salvo && salvo.versao === 1 && Object.keys(estado).every(campo =>
        Array.isArray(estado[campo]) ? Array.isArray(salvo[campo]) : typeof estado[campo] === typeof salvo[campo])) {
        estado = salvo;
      }
    } catch {
      avisar("Os dados anteriores não puderam ser lidos. O projeto pode ser usado nesta sessão.");
    }

    function avisar(texto, erro = false) {
      aviso.textContent = texto;
      aviso.classList.toggle("erro", erro);
    }

    function renderizar() {
      nav.innerHTML = Object.entries(abas).map(([id, nome]) =>
        `<button type="button" data-aba="${id}" aria-pressed="${id === aba}">${esc(nome)}</button>`).join("");
      corpo.innerHTML = exibir(estado, aba, filtro);
    }

    function aplicar(acao, dados) {
      try {
        const rascunho = JSON.parse(JSON.stringify(estado));
        const retorno = executar(rascunho, acao, dados);
        estado = rascunho;
        let mensagem = retorno;
        try {
          localStorage.setItem(chave, JSON.stringify(estado));
        } catch {
          mensagem += " Os dados ficam disponíveis nesta sessão.";
        }
        renderizar();
        avisar(mensagem);
      } catch (erro) {
        avisar(erro.message, true);
      }
    }

    app.addEventListener("submit", evento => {
      const form = evento.target;
      if (!form.dataset.form) return;
      evento.preventDefault();
      const dados = Object.fromEntries(new FormData(form));
      if (form.dataset.form === "buscar") {
        filtro = String(dados.termo || "").trim();
        renderizar();
        avisar(filtro ? "Busca aplicada." : "Busca limpa.");
        corpo.querySelector('[name="termo"]')?.focus();
      } else {
        aplicar(form.dataset.form, dados);
      }
    });

    app.addEventListener("click", evento => {
      const botao = evento.target.closest("[data-aba], [data-acao]");
      if (!botao) return;
      if (botao.dataset.aba) {
        aba = botao.dataset.aba;
        filtro = "";
        renderizar();
        nav.querySelector('[aria-pressed="true"]').focus();
        avisar("");
        return;
      }
      const { acao, id, confirmar } = botao.dataset;
      if (confirmar) {
        pendente = { acao, dados: { id } };
        dialogo.querySelector("p").textContent = confirmar;
        dialogo.showModal();
      } else {
        aplicar(acao, { id });
      }
    });

    dialogo.querySelector("[data-confirmar]").addEventListener("click", () => {
      const pedido = pendente;
      pendente = null;
      dialogo.close();
      if (pedido) aplicar(pedido.acao, pedido.dados);
    });
    dialogo.addEventListener("close", () => { pendente = null; });
    renderizar();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();

})();
