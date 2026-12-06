(function () {
"use strict";

const projeto = {"slug": "uniformes-em-dois-locais", "modo": "local", "aba": "Movimentar por local", "coluna": "Saldo por local", "exemplo": "Camiseta azul M"};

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
  const abas = { estoque: "Catálogo", operacao: config.aba, diario: "Livro de movimentações" };
  const iniciarEstado = () => ({ versao: 1, ultimo: 0, itens: [], diario: [], emprestimos: [] });
  const quantidade = valor => numero(valor, 1, 100000, true);
  const preco = valor => Math.round(numero(valor, 0, 1000000) * 100);
  const todosLocais = [["central", "Depósito"], ["balcao", "Balcão"]];
  const locais = { central: "Depósito", balcao: "Balcão" };

  function saldo(item) {
    if (modo === "lote") return item.lotes.reduce((soma, lote) => soma + lote.qtd, 0);
    if (modo === "local") return item.central + item.balcao;
    return item.qtd;
  }

  function registrar(estado, tipo, descricao) {
    estado.diario.push({ data: hoje(), tipo, descricao });
  }

  function movimentar(item, qtd, dados) {
    if (modo === "local") {
      if (!Object.hasOwn(locais, dados.local)) throw new Error("Escolha um local válido.");
      if (item[dados.local] + qtd < 0) throw new Error("Saldo insuficiente no local escolhido.");
      item[dados.local] += qtd;
    } else if (modo === "lote" && qtd > 0) {
      item.lotes.push({ vencimento: dataISO(dados.vencimento), qtd });
    } else if (modo === "lote") {
      // Consome primeiro o lote com vencimento mais próximo, entre os lotes válidos.
      const disponiveis = item.lotes.filter(lote => lote.vencimento >= hoje() && lote.qtd)
        .sort((a, b) => a.vencimento.localeCompare(b.vencimento));
      if (disponiveis.reduce((soma, lote) => soma + lote.qtd, 0) < -qtd) {
        throw new Error("O saldo dos lotes dentro da validade é insuficiente.");
      }
      let falta = -qtd;
      for (const lote of disponiveis) {
        const baixa = Math.min(falta, lote.qtd);
        lote.qtd -= baixa;
        falta -= baixa;
      }
    } else {
      if (item.qtd + qtd < 0) throw new Error("Saldo insuficiente.");
      item.qtd += qtd;
    }
  }

  function executar(estado, tipo, dados) {
    if (tipo === "cadastrar") {
      const nome = texto(dados.nome, 5, 50);
      if (estado.itens.some(item => normalizar(item.nome) === normalizar(nome))) {
        throw new Error("Já há um item com esse nome.");
      }
      const item = { id: ++estado.ultimo, nome, valor: preco(dados.valor), qtd: 0, central: 0, balcao: 0, lotes: [] };
      movimentar(item, quantidade(dados.qtd), { ...dados, local: "central" });
      estado.itens.push(item);
      registrar(estado, "Cadastro", nome + " · saldo inicial " + saldo(item));
      return "Item #" + item.id + " cadastrado.";
    }

    if (tipo === "devolver" && modo === "emprestimo") {
      const emprestimo = estado.emprestimos.find(x => x.id === Number(dados.id) && x.aberto);
      if (!emprestimo) throw new Error("Empréstimo em aberto não encontrado.");
      const item = buscar(estado.itens, emprestimo.item, "Item");
      movimentar(item, emprestimo.qtd, {});
      emprestimo.aberto = false;
      registrar(estado, "Devolução", item.nome + " · " + emprestimo.qtd + " un.");
      return "Material devolvido ao estoque.";
    }

    const item = buscar(estado.itens, dados.id, "Item");
    if (tipo === "preco") {
      const anterior = item.valor;
      item.valor = preco(dados.valor);
      registrar(estado, "Alteração de preço", item.nome + " · " + moeda(anterior / 100) + " → " + moeda(item.valor / 100));
      return "Preço atualizado.";
    }
    if (tipo === "descartar" && modo === "lote") {
      const vencidos = item.lotes.filter(lote => lote.vencimento < hoje() && lote.qtd > 0);
      if (!vencidos.length) throw new Error("Este item não tem lotes vencidos com saldo.");
      const total = vencidos.reduce((soma, lote) => soma + lote.qtd, 0);
      vencidos.forEach(lote => { lote.qtd = 0; });
      registrar(estado, "Descarte por validade", item.nome + " · " + total + " un.");
      return "Saldo dos lotes vencidos retirado do estoque.";
    }
    if (tipo === "remover") {
      if (saldo(item) || estado.emprestimos.some(x => x.aberto && x.item === item.id)) {
        throw new Error("Zere o saldo e encerre os empréstimos antes de remover.");
      }
      estado.itens = estado.itens.filter(x => x.id !== item.id);
      registrar(estado, "Remoção", item.nome);
      return "Item removido. O movimento continua no livro.";
    }
    if (tipo === "montar" && modo === "kit") {
      const pecaA = buscar(estado.itens, dados.pecaA, "Componente A");
      const pecaB = buscar(estado.itens, dados.pecaB, "Componente B");
      if (new Set([item.id, pecaA.id, pecaB.id]).size !== 3) throw new Error("Escolha três itens diferentes.");
      const qtd = quantidade(dados.qtd);
      const a = qtd * quantidade(dados.usoA);
      const b = qtd * quantidade(dados.usoB);
      if (pecaA.qtd < a || pecaB.qtd < b) throw new Error("Componentes insuficientes para montar os kits.");
      pecaA.qtd -= a;
      pecaB.qtd -= b;
      item.qtd += qtd;
      registrar(estado, "Montagem", qtd + " × " + item.nome + " · consumo: " + a + " × " + pecaA.nome + " e " + b + " × " + pecaB.nome);
      return "Kits montados e componentes baixados.";
    }
    const qtd = quantidade(dados.qtd);
    if (tipo === "transferir" && modo === "local") {
      if (!Object.hasOwn(locais, dados.local)) throw new Error("Escolha um local válido.");
      const destino = dados.local === "central" ? "balcao" : "central";
      movimentar(item, -qtd, dados);
      movimentar(item, qtd, { local: destino });
      registrar(estado, "Transferência", item.nome + " · " + qtd + " un. de " + locais[dados.local] + " para " + locais[destino]);
      return "Transferência registrada.";
    }
    if (tipo === "emprestar" && modo === "emprestimo") {
      const responsavel = texto(dados.responsavel, 2, 45);
      movimentar(item, -qtd, dados);
      estado.emprestimos.push({ id: estado.emprestimos.length + 1, item: item.id, qtd, responsavel, aberto: true });
      registrar(estado, "Empréstimo", item.nome + " · " + qtd + " un. para " + responsavel);
      return "Empréstimo registrado.";
    }
    if (tipo !== "entrada" && tipo !== "saida") throw new Error("Operação inválida.");
    movimentar(item, tipo === "entrada" ? qtd : -qtd, dados);
    const detalhe = modo === "local" ? " · " + locais[dados.local]
      : modo === "lote" && tipo === "entrada" ? " · validade " + dados.vencimento : "";
    registrar(estado, tipo === "entrada" ? "Entrada" : "Saída", item.nome + " · " + qtd + " un." + detalhe);
    return "Movimentação registrada.";
  }

  function exibir(estado, aba, filtro) {
    const itens = estado.itens;
    const opcoes = itens.map(item => [item.id, "#" + item.id + " · " + item.nome]);
    const itemCampo = (nome = "id", rotulo = "Item") => seletor(nome, rotulo, opcoes);
    const campoQtd = campo("qtd", "Quantidade");
    const campoPreco = campo("valor", "Preço unitário (R$)");
    const vencimento = campo("vencimento", "Validade do lote", { tipo: "date" });
    const local = seletor("local", "Local", todosLocais);
    if (aba === "diario") {
      return painel("Histórico do estoque", tabela(["Data", "Operação", "Descrição"],
        estado.diario.slice().reverse().map(x => [x.data, esc(x.tipo), esc(x.descricao)])));
    }
    if (aba === "operacao") {
      if (!itens.length) return painel("Movimentações", '<p class="nota">Cadastre um item no Catálogo para começar.</p>');
      const entrada = form("entrada", "Receber unidades", itemCampo() + campoQtd
        + (modo === "lote" ? vencimento : modo === "local" ? local : ""), "Registrar entrada");
      const saida = form("saida", "Registrar saída", itemCampo() + campoQtd + (modo === "local" ? local : ""), "Registrar saída");
      let especial;
      if (modo === "emprestimo") {
        especial = form("emprestar", "Emprestar ferramenta", itemCampo() + campoQtd
          + campo("responsavel", "Responsável fictício"), "Registrar empréstimo");
        especial += painel("Empréstimos em aberto", tabela(["Item", "Responsável", "Unidades", "Ação"],
          estado.emprestimos.filter(x => x.aberto).map(x => [
            esc(buscar(itens, x.item).nome), esc(x.responsavel), x.qtd, acao("devolver", x.id, "Registrar devolução")
          ])));
      } else if (modo === "lote") {
        especial = painel("Lotes disponíveis", tabela(["Item", "Validade", "Unidades", "Situação"],
          itens.flatMap(item => item.lotes.filter(x => x.qtd).map(x => [esc(item.nome), x.vencimento, x.qtd,
            x.vencimento < hoje() ? "Vencido" : "Disponível para saída"]))));
        const vencidos = itens.filter(item => item.lotes.some(lote => lote.qtd && lote.vencimento < hoje()));
        if (vencidos.length) especial += painel("Descarte de vencidos", vencidos.map(item =>
          acao("descartar", item.id, "Descartar vencidos de " + item.nome, "Retirar do estoque todos os lotes vencidos deste item?")).join(""));
      } else if (modo === "local") {
        especial = form("transferir", "Transferir entre depósito e balcão",
          itemCampo() + campoQtd + seletor("local", "Origem", todosLocais), "Transferir");
      } else {
        especial = form("montar", "Montar kits",
          itemCampo("id", "Item que recebe os kits") + campoQtd + itemCampo("pecaA", "Componente A")
          + campo("usoA", "Unidades de A por kit") + itemCampo("pecaB", "Componente B")
          + campo("usoB", "Unidades de B por kit"), "Montar");
      }
      return especial + entrada + saida;
    }

    const visiveis = itens.filter(item => normalizar(item.nome + " #" + item.id).includes(normalizar(filtro)));
    const detalhe = item => modo === "local" ? "Depósito " + item.central + " · Balcão " + item.balcao
      : modo === "lote" ? item.lotes.filter(x => x.qtd).length + " lote(s) com saldo"
      : modo === "emprestimo" ? estado.emprestimos.filter(x => x.aberto && x.item === item.id)
        .reduce((soma, x) => soma + x.qtd, 0) + " un. emprestada(s)" : "—";
    const linhas = visiveis.map(item => ["#" + item.id, esc(item.nome), saldo(item), esc(detalhe(item)),
      esc(moeda(item.valor / 100)), acao("remover", item.id, "Remover", "Remover este item do catálogo?")]);
    return painel("Resumo do estoque", metricas([["Itens", itens.length],
      ["Unidades em estoque", itens.reduce((soma, item) => soma + saldo(item), 0)],
      ["Valor do saldo", moeda(itens.reduce((soma, item) => soma + saldo(item) * item.valor, 0) / 100)]]))
      + form("cadastrar", "Cadastrar item", campo("nome", "Descrição", { dica: config.exemplo, limite: 50 })
        + campoQtd + campoPreco + (modo === "lote" ? vencimento : ""), "Cadastrar")
      + painel("Itens cadastrados", busca(filtro, "Nome ou código")
        + tabela(["Código", "Descrição", "Saldo", config.coluna, "Preço", "Ação"], linhas))
      + (itens.length ? form("preco", "Alterar preço", itemCampo() + campoPreco, "Salvar preço") : "");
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
