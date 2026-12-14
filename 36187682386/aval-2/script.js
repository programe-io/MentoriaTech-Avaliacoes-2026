/**
 * Camada de Regra de Negócio (Algoritmo Principal)
 * Responsável pelo estado, validações e operações das tarefas.
 */
class GerenciadorTarefas {
  constructor() {
    this.tarefas = [];
    this.proximoCodigo = 1;
  }

  /**
   * Valida os dados de entrada conforme as regras do sistema.
   */
  validarDados(titulo, prioridade) {
    if (typeof titulo !== "string" || titulo.trim().length < 5) {
      throw new Error("O título deve ter no mínimo 5 caracteres válidos.");
    }

    const prioridadeNumerica = Number(prioridade);
    if (!Number.isInteger(prioridadeNumerica) || prioridadeNumerica < 1 || prioridadeNumerica > 3) {
      throw new Error("A prioridade deve ser um valor inteiro entre 1 (alta) e 3 (baixa).");
    }
  }

  /**
   * 1. Cadastrar uma nova tarefa
   */
  cadastrarTarefa(titulo, prioridade) {
    this.validarDados(titulo, prioridade);

    const novaTarefa = {
      codigo: this.proximoCodigo++,
      titulo: titulo.trim(),
      prioridade: Number(prioridade),
      concluida: false
    };

    this.tarefas.push(novaTarefa);
    return novaTarefa;
  }

  /**
   * 2. Listar as tarefas cadastradas (retorna cópia segura)
   */
  listarTarefas() {
    return [...this.tarefas];
  }

  /**
   * 3. Marcar uma tarefa como concluída
   */
  marcarComoConcluida(codigo) {
    const tarefa = this.tarefas.find(item => item.codigo === Number(codigo));
    
    if (!tarefa) {
      throw new Error(`Tarefa com código #${codigo} não encontrada.`);
    }

    if (tarefa.concluida) {
      throw new Error("Esta tarefa já está marcada como concluída.");
    }

    tarefa.concluida = true;
    return tarefa;
  }

  /**
   * 4. Alterar a prioridade de uma tarefa
   */
  alterarPrioridade(codigo, novaPrioridade) {
    const prioridadeNumerica = Number(novaPrioridade);
    if (!Number.isInteger(prioridadeNumerica) || prioridadeNumerica < 1 || prioridadeNumerica > 3) {
      throw new Error("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
    }

    const tarefa = this.tarefas.find(item => item.codigo === Number(codigo));
    
    if (!tarefa) {
      throw new Error(`Tarefa com código #${codigo} não encontrada.`);
    }

    tarefa.prioridade = prioridadeNumerica;
    return tarefa;
  }
}

/**
 * Camada de Interface (Manipulação do DOM)
 * Conecta as ações da tela ao GerenciadorTarefas.
 */
class InterfaceTarefas {
  constructor(gerenciador) {
    this.gerenciador = gerenciador;
    
    // Referências aos elementos da página
    this.formulario = document.getElementById("formulario-tarefa");
    this.campoTitulo = document.getElementById("campo-titulo");
    this.campoPrioridade = document.getElementById("campo-prioridade");
    this.elementoRetorno = document.getElementById("mensagem-retorno");
    this.corpoTabela = document.getElementById("corpo-lista-tarefas");
    this.estadoVazio = document.getElementById("estado-vazio");
    this.elementoContador = document.getElementById("contador-tarefas");
    this.temporizadorRetorno = null;

    this.inicializarEventos();
    this.renderizarLista();
  }

  inicializarEventos() {
    // Envio do formulário de cadastro
    this.formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      this.processarCadastro();
    });

    // Clique no botão de concluir tarefa
    this.corpoTabela.addEventListener("click", (evento) => {
      if (evento.target.matches(".botao-concluir")) {
        const codigo = evento.target.dataset.codigo;
        this.processarConclusao(codigo);
      }
    });

    // Alteração no seletor de prioridade
    this.corpoTabela.addEventListener("change", (evento) => {
      if (evento.target.matches(".seletor-prioridade")) {
        const codigo = evento.target.dataset.codigo;
        const novaPrioridade = evento.target.value;
        this.processarAlteracaoPrioridade(codigo, novaPrioridade);
      }
    });
  }

  processarCadastro() {
    try {
      const titulo = this.campoTitulo.value;
      const prioridade = this.campoPrioridade.value;

      const tarefaCriada = this.gerenciador.cadastrarTarefa(titulo, prioridade);
      
      this.formulario.reset();
      this.campoPrioridade.value = "2";
      this.exibirMensagem(`Tarefa #${tarefaCriada.codigo} cadastrada com sucesso!`, "sucesso");
      this.renderizarLista();
    } catch (erro) {
      this.exibirMensagem(erro.message, "erro");
    }
  }

  processarConclusao(codigo) {
    try {
      this.gerenciador.marcarComoConcluida(codigo);
      this.exibirMensagem(`Tarefa #${codigo} marcada como concluída!`, "sucesso");
      this.renderizarLista();
    } catch (erro) {
      this.exibirMensagem(erro.message, "erro");
    }
  }

  processarAlteracaoPrioridade(codigo, novaPrioridade) {
    try {
      this.gerenciador.alterarPrioridade(codigo, novaPrioridade);
      this.exibirMensagem(`Prioridade da tarefa #${codigo} atualizada.`, "sucesso");
      this.renderizarLista();
    } catch (erro) {
      this.exibirMensagem(erro.message, "erro");
      this.renderizarLista();
    }
  }

  exibirMensagem(texto, tipo) {
    this.elementoRetorno.textContent = texto;
    this.elementoRetorno.className = `mensagem-retorno ${tipo}`;
    
    clearTimeout(this.temporizadorRetorno);
    this.temporizadorRetorno = setTimeout(() => {
      this.elementoRetorno.classList.add("oculto");
    }, 4000);
  }

  renderizarLista() {
    const listaTarefas = this.gerenciador.listarTarefas();
    this.corpoTabela.innerHTML = "";

    this.elementoContador.textContent = `${listaTarefas.length} ${listaTarefas.length === 1 ? "tarefa" : "tarefas"}`;

    if (listaTarefas.length === 0) {
      this.estadoVazio.classList.remove("oculto");
      return;
    }

    this.estadoVazio.classList.add("oculto");

    listaTarefas.forEach((tarefa) => {
      const linha = document.createElement("tr");
      linha.className = `linha-tarefa ${tarefa.concluida ? "concluida" : ""}`;

      linha.innerHTML = `
        <td><strong>#${String(tarefa.codigo).padStart(3, "0")}</strong></td>
        <td class="titulo-tarefa">${this.escaparHTML(tarefa.titulo)}</td>
        <td>
          <select 
            class="seletor-prioridade prioridade-${tarefa.prioridade}" 
            data-codigo="${tarefa.codigo}"
            aria-label="Alterar prioridade da tarefa ${tarefa.codigo}"
            ${tarefa.concluida ? "disabled" : ""}
          >
            <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>1 - Alta</option>
            <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>2 - Média</option>
            <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>3 - Baixa</option>
          </select>
        </td>
        <td>
          <span class="etiqueta-status ${tarefa.concluida ? "status-concluida" : "status-pendente"}">
            ${tarefa.concluida ? "Concluída" : "Pendente"}
          </span>
        </td>
        <td>
          <button 
            type="button" 
            class="botao botao-concluir" 
            data-codigo="${tarefa.codigo}"
            ${tarefa.concluida ? "disabled" : ""}
          >
            ${tarefa.concluida ? "Finalizada" : "Concluir"}
          </button>
        </td>
      `;

      this.corpoTabela.appendChild(linha);
    });
  }

  escaparHTML(texto) {
    const elementoTemporario = document.createElement("div");
    elementoTemporario.textContent = texto;
    return elementoTemporario.innerHTML;
  }
}

// Inicialização da aplicação ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
  const sistema = new GerenciadorTarefas();
  new InterfaceTarefas(sistema);
});