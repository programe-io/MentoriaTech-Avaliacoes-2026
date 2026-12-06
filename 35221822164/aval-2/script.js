(function () {
  function iniciar() {
    const painel = document.querySelector("#painel-tarefas");
    if (!painel || painel.dataset.iniciado) return;
    painel.dataset.iniciado = "sim";

    const formulario = painel.querySelector("#cadastro");
    const campos = formulario.elements;
    const areaTarefas = painel.querySelector("#tarefas");
    const resumo = painel.querySelector("#resumo");
    const mensagem = painel.querySelector("#mensagem");
    const confirmacao = painel.querySelector("#confirmacao");
    const chave = "avaliacao-2t-agenda-de-estudos";
    const prioridades = ["1 — Alta", "2 — Média", "3 — Baixa"];
    let tarefas = [];
    let ultimoCodigo = 0;
    let codigoParaExcluir = null;

    try {
      const salvo = JSON.parse(localStorage.getItem(chave));
      if (salvo && Array.isArray(salvo.tarefas) && Number.isSafeInteger(salvo.ultimoCodigo)) {
        tarefas = salvo.tarefas;
        ultimoCodigo = salvo.ultimoCodigo;
      }
    } catch {
      // O editor pode restringir o armazenamento. O painel também funciona em memória.
    }

    function validarDadosDaTarefa(titulo, prioridade) {
      if (titulo.length < 5 || titulo.length > 100) {
        throw new Error("Digite um título de 5 a 100 caracteres.");
      }
      if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
        throw new Error("Use uma prioridade inteira entre 1 e 3.");
      }
    }

    function cadastrarTarefa(titulo, prioridade, detalhe) {
      validarDadosDaTarefa(titulo, prioridade);
      if (!["Matemática", "Português", "Ciências", "Outras"].includes(detalhe)) {
        throw new Error("Selecione uma opção válida.");
      }
      ultimoCodigo++;
      const tarefa = { codigo: ultimoCodigo, titulo, prioridade, status: true, detalhe };
      tarefas.push(tarefa);
      return tarefa;
    }

    function listarTarefas() {
      return tarefas;
    }

    function buscarTarefa(codigo) {
      const tarefa = tarefas.find(item => item.codigo === codigo);
      if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
      }
      return tarefa;
    }

    function concluirTarefa(codigo) {
      const tarefa = buscarTarefa(codigo);
      if (!tarefa.status) {
        throw new Error("Essa tarefa já foi concluída.");
      }
      tarefa.status = false;
    }

    function alterarPrioridade(codigo, prioridade) {
      const tarefa = buscarTarefa(codigo);
      validarDadosDaTarefa(tarefa.titulo, prioridade);
      tarefa.prioridade = prioridade;
    }

    function excluirTarefa(codigo) {
      buscarTarefa(codigo);
      tarefas = tarefas.filter(tarefa => tarefa.codigo !== codigo);
    }

    function avisar(texto, erro = false) {
      mensagem.textContent = texto;
      mensagem.classList.toggle("erro", erro);
    }

    function atualizarPainel(texto) {
      let aviso = texto;
      try {
        localStorage.setItem(chave, JSON.stringify({ tarefas, ultimoCodigo }));
      } catch {
        aviso += " Alteração mantida nesta sessão.";
      }
      renderizar();
      avisar(aviso);
    }

    function criarElemento(tag, texto, classe) {
      const elemento = document.createElement(tag);
      if (classe) elemento.className = classe;
      elemento.textContent = texto;
      return elemento;
    }

    function montarTarefa(tarefa) {
      const item = criarElemento("article", "", "tarefa");
      item.dataset.codigo = String(tarefa.codigo);
      const identificacao = criarElemento("div", "", "identificacao");
      const titulo = criarElemento("h3", tarefa.titulo, "titulo-tarefa");
      const codigo = criarElemento("span", "#" + tarefa.codigo, "codigo");
      const status = criarElemento("span", tarefa.status ? "Pendente" : "Concluída",
        tarefa.status ? "estado pendente" : "estado concluida");
      identificacao.append(codigo, status);
      identificacao.append(criarElemento("span", tarefa.detalhe, "detalhe"));
      item.append(identificacao, titulo);

      const acoes = criarElemento("div", "", "acoes");
      const seletor = document.createElement("select");
      seletor.setAttribute("aria-label", "Prioridade da tarefa " + tarefa.codigo);
      prioridades.forEach((rotulo, indice) => {
        const opcao = criarElemento("option", rotulo);
        opcao.value = String(indice + 1);
        seletor.append(opcao);
      });
      seletor.value = String(tarefa.prioridade);
      seletor.addEventListener("change", () => {
        try {
          alterarPrioridade(tarefa.codigo, Number(seletor.value));
          atualizarPainel("Prioridade alterada.");
          const atual = areaTarefas.querySelector('[data-codigo="' + tarefa.codigo + '"] select');
          (atual || campos.titulo).focus();
        } catch (erro) {
          seletor.value = String(tarefa.prioridade);
          avisar(erro.message, true);
        }
      });

      const concluir = criarElemento("button", tarefa.status ? "Concluir" : "Concluída");
      concluir.type = "button";
      concluir.disabled = !tarefa.status;
      concluir.addEventListener("click", () => {
        try {
          concluirTarefa(tarefa.codigo);
          atualizarPainel("Tarefa concluída.");
          campos.titulo.focus();
        } catch (erro) {
          avisar(erro.message, true);
        }
      });

      const excluir = criarElemento("button", "Excluir", "secundario");
      excluir.type = "button";
      excluir.addEventListener("click", () => {
        codigoParaExcluir = tarefa.codigo;
        painel.querySelector("#alvo-exclusao").textContent = tarefa.titulo;
        confirmacao.returnValue = "";
        confirmacao.showModal();
      });

      acoes.append(seletor, concluir, excluir);
      item.append(acoes);
      return item;
    }

    function preencherLista(destino, itens, textoVazio) {
      if (!itens.length) {
        destino.append(criarElemento("p", textoVazio, "vazio"));
      }
      for (const tarefa of itens) {
        destino.append(montarTarefa(tarefa));
      }
    }

    function renderizar() {
      const todas = listarTarefas();
      const pendentes = todas.filter(tarefa => tarefa.status).length;
      resumo.textContent = pendentes + " pendente(s) · " + (todas.length - pendentes) + " concluída(s)";
      areaTarefas.replaceChildren();
      const disciplina = painel.querySelector("#disciplina-filtro").value;
      const visiveis = todas.filter(tarefa => !disciplina || tarefa.detalhe === disciplina);
      const concluidas = visiveis.filter(tarefa => !tarefa.status).length;
      const percentual = visiveis.length ? Math.round(100 * concluidas / visiveis.length) : 0;
      painel.querySelector("#progresso").value = percentual;
      painel.querySelector("#andamento").textContent =
        concluidas + " de " + visiveis.length + " concluídas (" + percentual + "%)";
      preencherLista(areaTarefas, visiveis, "Nenhuma atividade nesta seleção.");
    }

    formulario.addEventListener("submit", evento => {
      evento.preventDefault();
      try {
        const titulo = campos.titulo.value.trim();
        const prioridade = Number(campos.prioridade.value);
        const detalhe = campos.detalhe.value;
        const tarefa = cadastrarTarefa(titulo, prioridade, detalhe);
        formulario.reset();
        atualizarPainel("Tarefa #" + tarefa.codigo + " cadastrada.");
        campos.titulo.focus();
      } catch (erro) {
        avisar(erro.message, true);
      }
    });

    confirmacao.addEventListener("close", () => {
      if (confirmacao.returnValue === "excluir") {
        try {
          excluirTarefa(codigoParaExcluir);
          atualizarPainel("Tarefa excluída.");
          campos.titulo.focus();
        } catch (erro) {
          avisar(erro.message, true);
        }
      }
    });

    painel.querySelector("#disciplina-filtro").addEventListener("change", renderizar);
    renderizar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
