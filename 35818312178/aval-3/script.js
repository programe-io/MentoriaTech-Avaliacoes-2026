(function () {
"use strict";

const projeto = {"slug": "auditoria-de-fichas", "modo": "auditoria", "aba": "Revisão", "coluna": "", "exemplo": "Célia Estudo"};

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
  const abas = { pessoas: "Fichas", coleta: "Coletar medidas", relatorio: "Análise", especial: config.aba };
  const iniciarEstado = () => ({ versao: 1, ultimo: 0, pessoas: [], avaliacoes: [], rodadas: [] });
  const grupos = [["a", "Grupo A"], ["b", "Grupo B"], ["c", "Grupo C"]];
  const grupo = id => grupos.find(([codigo]) => codigo === id)?.[1];
  const faixas = [
    [18.5, "Abaixo do peso"], [25, "Peso normal"], [30, "Sobrepeso"], [35, "Obesidade grau I"],
    [40, "Obesidade grau II"], [Infinity, "Obesidade grau III"]
  ];

  function calcularIMC(peso, altura) {
    return peso / altura ** 2;
  }

  function classificarIMC(imc, idade) {
    if (idade < 20) return "Sem faixa adulta";
    return faixas.find(([limite]) => imc < limite)[1];
  }

  function lerMedidas(dados) {
    const idade = numero(dados.idade, 1, 120, true);
    const altura = numero(dados.altura, 0.5, 2.5);
    const peso = numero(dados.peso, 2, 500);
    const data = dataISO(dados.data);
    if (data > hoje()) throw new Error("Use uma data de avaliação até hoje.");
    return { idade, altura, peso, data };
  }

  function nomeFicticio(valor) {
    const nome = texto(valor, 2, 50);
    if ((nome.match(/\p{L}/gu) || []).length < 2) throw new Error("Informe um nome fictício com pelo menos duas letras.");
    return nome;
  }

  function importarAcervo(dados) {
    const fonte = String(dados.json ?? "");
    if (fonte.length > 500000) throw new Error("O acervo excede o limite de 500 mil caracteres.");
    if (dados.confirmacao !== "SUBSTITUIR") throw new Error("Digite SUBSTITUIR para confirmar a troca do acervo.");
    let lido;
    try {
      lido = JSON.parse(fonte);
    } catch {
      throw new Error("O conteúdo deve ser um JSON válido.");
    }
    if (lido?.formato !== "acervo-3t-v1" || !Array.isArray(lido.pessoas) || !Array.isArray(lido.avaliacoes)
      || lido.pessoas.length > 1000 || lido.avaliacoes.length > 4000) {
      throw new Error("Use um backup no formato do Acervo de Estudos, dentro dos limites de registros.");
    }
    const ids = new Set();
    const idSeguro = valor => {
      const id = numero(valor, 1, 900000000, true);
      if (ids.has(id)) throw new Error("O backup contém identificadores repetidos.");
      ids.add(id);
      return id;
    };
    const pessoas = lido.pessoas.map(p => {
      if (!p || typeof p.nome !== "string" || !grupo(p.grupo)) throw new Error("O backup tem uma ficha inválida.");
      return { id: idSeguro(p.id), nome: nomeFicticio(p.nome), grupo: p.grupo };
    });
    const aoVinculo = new Set(pessoas.map(p => p.id));
    const avaliacoes = lido.avaliacoes.map(a => {
      if (!a || !aoVinculo.has(a.pessoa)) throw new Error("O backup contém uma avaliação sem ficha correspondente.");
      return { id: idSeguro(a.id), pessoa: a.pessoa, ...lerMedidas(a), status: "registrada" };
    });
    const ultimo = Math.max(numero(lido.ultimo, 0, 900000000, true), ...ids);
    return { pessoas, avaliacoes, ultimo };
  }

  function executar(estado, tipo, dados) {
    if (tipo === "pessoa") {
      const nome = nomeFicticio(dados.nome);
      if (!grupo(dados.grupo)) throw new Error("Escolha um grupo válido.");
      estado.pessoas.push({ id: ++estado.ultimo, nome, grupo: dados.grupo });
      return "Ficha #" + estado.ultimo + " cadastrada.";
    }
    if (tipo === "renomear") {
      const pessoa = buscar(estado.pessoas, dados.id, "Ficha");
      pessoa.nome = nomeFicticio(dados.nome);
      return "Nome atualizado. O vínculo com as avaliações foi mantido.";
    }
    if (tipo === "excluir-pessoa") {
      const pessoa = buscar(estado.pessoas, dados.id, "Ficha");
      if (estado.avaliacoes.some(x => x.pessoa === pessoa.id)) {
        throw new Error("Remova as avaliações vinculadas antes de remover esta ficha.");
      }
      estado.pessoas = estado.pessoas.filter(x => x.id !== pessoa.id);
      return "Ficha removida.";
    }
    if (tipo === "rodada" && modo === "rodadas") {
      const titulo = texto(dados.titulo, 5, 45);
      const data = dataISO(dados.data);
      if (data > hoje()) throw new Error("A rodada deve ocorrer até hoje.");
      estado.rodadas.push({ id: ++estado.ultimo, titulo, data, aberta: true });
      return "Rodada aberta.";
    }
    if (tipo === "fechar" && modo === "rodadas") {
      const rodada = buscar(estado.rodadas, dados.id, "Rodada");
      if (!rodada.aberta) throw new Error("A rodada já está encerrada.");
      if (!estado.avaliacoes.some(x => x.rodada === rodada.id)) throw new Error("Registre uma avaliação antes de encerrar.");
      rodada.aberta = false;
      return "Rodada encerrada e protegida de alterações.";
    }
    if (tipo === "importar" && modo === "acervo") {
      Object.assign(estado, importarAcervo(dados));
      return "Acervo restaurado com os vínculos verificados.";
    }
    if (tipo === "coletar") {
      const pessoa = buscar(estado.pessoas, dados.pessoa, "Ficha");
      const rodada = modo === "rodadas" ? buscar(estado.rodadas, dados.rodada, "Rodada") : null;
      if (rodada && !rodada.aberta) throw new Error("Selecione uma rodada aberta.");
      if (rodada && estado.avaliacoes.some(a => a.rodada === rodada.id && a.pessoa === pessoa.id)) {
        throw new Error("Esta ficha já tem uma avaliação na rodada.");
      }
      const medida = lerMedidas({ ...dados, data: rodada ? rodada.data : dados.data });
      const avaliacao = { id: ++estado.ultimo, pessoa: pessoa.id, ...medida,
        status: modo === "auditoria" ? "pendente" : "registrada" };
      if (rodada) avaliacao.rodada = rodada.id;
      if (modo === "replica") {
        const alturaB = numero(dados.alturaB, 0.5, 2.5);
        const pesoB = numero(dados.pesoB, 2, 500);
        if (Math.abs(alturaB - medida.altura) > 0.0200001 || Math.abs(pesoB - medida.peso) > 0.5000001) {
          throw new Error("As leituras excedem a tolerância didática. Revise e informe as duas medidas novamente.");
        }
        avaliacao.leituras = [[medida.altura, medida.peso], [alturaB, pesoB]];
        avaliacao.altura = (medida.altura + alturaB) / 2;
        avaliacao.peso = (medida.peso + pesoB) / 2;
      }
      estado.avaliacoes.push(avaliacao);
      return "Avaliação #" + avaliacao.id + " registrada.";
    }

    const avaliacao = buscar(estado.avaliacoes, dados.id, "Avaliação");
    if (tipo === "parecer" && modo === "auditoria") {
      if (avaliacao.status !== "pendente") throw new Error("A avaliação já recebeu parecer.");
      if (dados.decisao !== "aprovada" && dados.decisao !== "devolvida") throw new Error("Decisão inválida.");
      avaliacao.revisor = texto(dados.revisor, 2, 45);
      avaliacao.nota = texto(dados.nota, 5, 160);
      avaliacao.status = dados.decisao;
      return "Parecer registrado.";
    }
    if (tipo === "excluir-medida") {
      if (modo === "rodadas" && !buscar(estado.rodadas, avaliacao.rodada, "Rodada").aberta) {
        throw new Error("As avaliações de uma rodada encerrada ficam bloqueadas.");
      }
      if (modo === "auditoria" && avaliacao.status !== "pendente") throw new Error("Uma avaliação com parecer permanece no histórico.");
      estado.avaliacoes = estado.avaliacoes.filter(x => x.id !== avaliacao.id);
      return "Avaliação removida.";
    }
    throw new Error("Operação inválida.");
  }

  function exibir(estado, aba, filtro) {
    const { pessoas, avaliacoes, rodadas } = estado;
    const opcoes = pessoas.map(p => [p.id, "#" + p.id + " · " + p.nome]);
    const pessoaOpcoes = seletor("pessoa", "Ficha fictícia", opcoes);
    const filtrarFicha = pessoa => normalizar("#" + pessoa.id + " " + pessoa.nome + " " + grupo(pessoa.grupo)).includes(normalizar(filtro));

    if (aba === "pessoas") {
      const lista = pessoas.filter(filtrarFicha).slice().reverse();
      return form("pessoa", "Nova ficha fictícia", campo("nome", "Nome fictício", { limite: 50, dica: config.exemplo })
        + seletor("grupo", "Grupo da atividade", grupos), "Cadastrar")
        + painel("Cadastro de fichas", busca(filtro, "Nome, código ou grupo") + tabela(
          ["Código", "Nome", "Grupo", "Avaliações vinculadas", "Ação"], lista.map(p => [
            "#" + p.id, esc(p.nome), esc(grupo(p.grupo)), avaliacoes.filter(a => a.pessoa === p.id).length,
            acao("excluir-pessoa", p.id, "Remover ficha", "Remover esta ficha fictícia?")
          ]))) + (pessoas.length ? form("renomear", "Editar nome da ficha", seletor("id", "Ficha", opcoes)
            + campo("nome", "Novo nome fictício", { limite: 50 }), "Salvar alteração") : "");
    }
    if (aba === "coleta") {
      if (!pessoas.length) return painel("Coletar medidas", '<p class="nota">Cadastre uma ficha fictícia na aba Fichas.</p>');
      const abertas = rodadas.filter(r => r.aberta);
      if (modo === "rodadas" && !abertas.length) return painel("Coletar medidas", '<p class="nota">Abra uma rodada antes de coletar.</p>');
      const contexto = modo === "rodadas" ? seletor("rodada", "Rodada aberta", abertas.map(r => [r.id, r.titulo + " · " + r.data]))
        : campo("data", "Data da avaliação", { tipo: "date", valor: hoje() });
      const replicas = modo === "replica" ? campo("alturaB", "Altura B (m)") + campo("pesoB", "Peso B (kg)") : "";
      const textoModo = modo === "replica" ? painel("Como registrar", '<p class="nota">Informe duas leituras. O exercício usa tolerâncias de 0,02 m e 0,5 kg e registra a média.</p>') : "";
      return textoModo + form("coletar", "Nova avaliação", pessoaOpcoes + contexto + campo("idade", "Idade na avaliação (anos)")
        + campo("altura", modo === "replica" ? "Altura A (m)" : "Altura (m)", { dica: "1,70" })
        + campo("peso", modo === "replica" ? "Peso A (kg)" : "Peso (kg)", { dica: "65,0" }) + replicas, "Registrar avaliação");
    }
    if (aba === "especial" && modo === "rodadas") {
      return form("rodada", "Abrir rodada", campo("titulo", "Nome da rodada", { limite: 45 }) +
        campo("data", "Data", { tipo: "date", valor: hoje() }), "Abrir")
        + painel("Rodadas de coleta", tabela(["Rodada", "Data", "Avaliações", "Situação", "Ação"],
          rodadas.map(r => [esc(r.titulo), r.data, avaliacoes.filter(a => a.rodada === r.id).length,
            r.aberta ? "Aberta" : "Encerrada", r.aberta ? acao("fechar", r.id, "Encerrar", "Encerrar e bloquear a rodada?") : "—"])));
    }
    if (aba === "especial" && modo === "auditoria") {
      const pendentes = avaliacoes.filter(a => a.status === "pendente");
      const revisao = pendentes.length ? form("parecer", "Registrar parecer sobre o preenchimento",
        seletor("id", "Avaliação", pendentes.map(a => [a.id, "#" + a.id + " · " + buscar(pessoas, a.pessoa).nome]))
        + seletor("decisao", "Resultado", [["aprovada", "Aprovada"], ["devolvida", "Devolvida"]])
        + campo("revisor", "Revisor fictício", { limite: 45 }) + campo("nota", "Justificativa", { limite: 160 }), "Salvar decisão") : "";
      return revisao + painel("Trilha de revisão", tabela(["Avaliação", "Situação", "Revisor fictício", "Parecer"],
        avaliacoes.slice().reverse().map(a => ["#" + a.id, esc(a.status), esc(a.revisor || "—"), esc(a.nota || "Aguardando revisão")])));
    }
    if (aba === "especial" && modo === "replica") {
      return painel("Conferência das leituras", tabela(["Avaliação", "Data", "Alturas A / B", "Pesos A / B", "Diferenças"],
        avaliacoes.slice().reverse().map(a => {
          const [[alturaA, pesoA], [alturaB, pesoB]] = a.leituras;
          return ["#" + a.id, a.data, decimal(alturaA, 2) + " / " + decimal(alturaB, 2),
            decimal(pesoA) + " / " + decimal(pesoB),
            decimal(Math.abs(alturaA - alturaB), 2) + " m · " + decimal(Math.abs(pesoA - pesoB)) + " kg"];
        })));
    }
    if (aba === "especial" && modo === "acervo") {
      const json = JSON.stringify({ formato: "acervo-3t-v1", ultimo: estado.ultimo, pessoas, avaliacoes }, null, 2);
      const amostra = ["grupo;data;idade;altura_m;peso_kg;imc", ...avaliacoes.map(a => [
        buscar(pessoas, a.pessoa).grupo.toUpperCase(), a.data, a.idade, decimal(a.altura, 2),
        decimal(a.peso), decimal(calcularIMC(a.peso, a.altura))
      ].join(";"))].join("\n");
      return painel("Exportar acervo fictício", `<label>Backup JSON com vínculos<textarea readonly rows="7">${esc(json)}</textarea></label>
        <label>CSV sem nomes ou códigos de ficha<textarea readonly rows="4">${esc(amostra)}</textarea></label>`)
        + form("importar", "Restaurar e substituir o acervo", '<label>Cole um backup JSON<textarea name="json" rows="6" required></textarea></label>'
          + campo("confirmacao", "Digite SUBSTITUIR"), "Restaurar");
    }

    const visiveis = avaliacoes.filter(a => filtrarFicha(buscar(pessoas, a.pessoa)))
      .sort((a, b) => b.data.localeCompare(a.data) || b.id - a.id);
    const consolidadas = modo === "auditoria" ? visiveis.filter(a => a.status === "aprovada") : visiveis;
    const imcs = consolidadas.map(a => calcularIMC(a.peso, a.altura)).sort((a, b) => a - b);
    const meio = Math.floor(imcs.length / 2);
    const mediana = imcs.length ? (imcs[meio] + imcs[Math.floor((imcs.length - 1) / 2)]) / 2 : null;
    const distribuicao = [...faixas.map(([, nome]) => nome), "Sem faixa adulta"].map(faixa => {
      const qtd = consolidadas.filter(a => classificarIMC(calcularIMC(a.peso, a.altura), a.idade) === faixa).length;
      return `<div class="barra"><span>${esc(faixa)}</span><meter aria-label="${esc(faixa)}" min="0" max="${consolidadas.length || 1}" value="${qtd}"></meter><strong>${qtd}</strong></div>`;
    }).join("");
    const linhas = visiveis.map(a => {
      const imc = calcularIMC(a.peso, a.altura);
      const contexto = modo === "rodadas" ? buscar(rodadas, a.rodada).titulo : a.status;
      return ["#" + a.id, esc(buscar(pessoas, a.pessoa).nome), a.data, a.idade, decimal(a.altura, 2),
        decimal(a.peso), decimal(imc), esc(classificarIMC(imc, a.idade)), esc(contexto),
        acao("excluir-medida", a.id, "Remover", "Remover a avaliação vinculada?")];
    });
    return painel("Resumo da análise", busca(filtro, "Nome, código da ficha ou grupo") + metricas([
      ["Resultados filtrados", visiveis.length], [modo === "auditoria" ? "Aprovadas na seleção" : "Fichas representadas",
        modo === "auditoria" ? consolidadas.length : new Set(visiveis.map(a => a.pessoa)).size],
      ["Mediana de IMC", mediana === null ? "—" : decimal(mediana)]
    ]) + distribuicao)
      + painel("Avaliações vinculadas", tabela(["Código", "Ficha", "Data", "Idade", "Altura (m)", "Peso (kg)", "IMC",
        "Faixa didática", modo === "rodadas" ? "Rodada" : "Situação", "Ação"], linhas));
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
