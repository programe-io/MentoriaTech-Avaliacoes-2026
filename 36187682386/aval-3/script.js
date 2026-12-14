/**
 * Camada de Regra de Negócio (Controle de IMC de Pacientes)
 * Responsável pelas validações, cálculo do IMC, faixa de peso saudável e interpretação.
 */
class ControleIMC {
  constructor() {
    this.pacientes = [];
    this.proximoId = 1;
  }

  /**
   * Valida os dados de entrada do paciente.
   */
  validarDados(nome, peso, altura) {
    if (typeof nome !== "string" || nome.trim().length < 3) {
      throw new Error("O nome do paciente deve conter no mínimo 3 caracteres.");
    }

    const pesoNumerico = Number(peso);
    if (Number.isNaN(pesoNumerico) || pesoNumerico < 1 || pesoNumerico > 500) {
      throw new Error("Informe um peso válido entre 1 kg e 500 kg.");
    }

    const alturaNumerica = Number(altura);
    if (Number.isNaN(alturaNumerica) || alturaNumerica < 0.5 || alturaNumerica > 2.5) {
      throw new Error("Informe uma altura válida em metros (ex: 1.75).");
    }
  }

  /**
   * Calcula o IMC: Peso / (Altura * Altura)
   */
  calcularIndice(peso, altura) {
    const imc = peso / (altura * altura);
    return Number(imc.toFixed(2));
  }

  /**
   * Calcula a faixa de peso saudável estimada (IMC entre 18,5 e 24,9) para a altura informada.
   */
  calcularFaixaPesoSaudavel(altura) {
    const pesoMinimo = 18.5 * (altura * altura);
    const pesoMaximo = 24.9 * (altura * altura);
    return {
      minimo: Number(pesoMinimo.toFixed(1)),
      maximo: Number(pesoMaximo.toFixed(1))
    };
  }

  /**
   * Classifica o IMC e fornece informações explicativas sobre o resultado.
   */
  obterInformacoesIMC(imc) {
    if (imc < 18.5) {
      return {
        rotulo: "Abaixo do peso",
        categoria: "abaixo",
        descricao:
          "O índice está abaixo da faixa de referência para adultos (18,5 a 24,9 kg/m²). " +
          "Esse resultado pode indicar reserva energética reduzida ou necessidade de ajuste nutricional. " +
          "Recomenda-se avaliação individualizada com profissional de saúde."
      };
    }

    if (imc < 25) {
      return {
        rotulo: "Peso normal",
        categoria: "normal",
        descricao:
          "O índice encontra-se dentro da faixa considerada adequada pela Organização Mundial da Saúde (18,5 a 24,9 kg/m²). " +
          "Manter alimentação equilibrada e rotina regular de atividade física auxilia na preservação desse quadro."
      };
    }

    if (imc < 30) {
      return {
        rotulo: "Sobrepeso",
        categoria: "sobrepeso",
        descricao:
          "O índice está ligeiramente acima da faixa de referência (25,0 a 29,9 kg/m²). " +
          "Como o IMC não diferencia massa muscular de tecido adiposo, vale avaliar composição corporal " +
          "e hábitos de vida junto a um profissional de saúde."
      };
    }

    if (imc < 35) {
      return {
        rotulo: "Obesidade Grau I",
        categoria: "obesidade",
        descricao:
          "O índice situa-se na faixa de Obesidade Grau I (30,0 a 34,9 kg/m²), o que costuma elevar o risco metabólico " +
          "e cardiovascular. Acompanhamento médico e nutricional é indicado para planejar metas seguras."
      };
    }

    if (imc < 40) {
      return {
        rotulo: "Obesidade Grau II",
        categoria: "obesidade",
        descricao:
          "O índice situa-se na faixa de Obesidade Grau II (35,0 a 39,9 kg/m²), considerada severa. " +
          "É recomendável acompanhamento clínico multidisciplinar para avaliação detalhada de saúde."
      };
    }

    return {
      rotulo: "Obesidade Grau III",
      categoria: "obesidade",
      descricao:
        "O índice está igual ou acima de 40,0 kg/m² (Obesidade Grau III). " +
        "Recomenda-se acompanhamento médico especializado para monitoramento clínico e plano de cuidado estruturado."
    };
  }

  /**
   * Registra a avaliação do paciente e retorna o objeto completo.
   */
  avaliarPaciente(nome, peso, altura) {
    this.validarDados(nome, peso, altura);

    const pesoNumerico = Number(peso);
    const alturaNumerica = Number(altura);
    const imc = this.calcularIndice(pesoNumerico, alturaNumerica);
    const informacoes = this.obterInformacoesIMC(imc);
    const faixaPeso = this.calcularFaixaPesoSaudavel(alturaNumerica);

    const avaliacao = {
      id: this.proximoId++,
      data: new Date().toLocaleDateString("pt-BR"),
      nome: nome.trim(),
      peso: pesoNumerico,
      altura: alturaNumerica,
      imc,
      informacoes,
      faixaPeso
    };

    this.pacientes.unshift(avaliacao);
    return avaliacao;
  }

  listarPacientes() {
    return [...this.pacientes];
  }

  buscarPorId(id) {
    return this.pacientes.find(item => item.id === Number(id)) || null;
  }

  removerPaciente(id) {
    const indice = this.pacientes.findIndex(item => item.id === Number(id));
    if (indice === -1) {
      throw new Error("Registro do paciente não encontrado.");
    }
    this.pacientes.splice(indice, 1);
  }

  limparLista() {
    this.pacientes = [];
  }
}

/**
 * Camada de Interface (Manipulação do DOM)
 */
class InterfaceIMC {
  constructor(controlador) {
    this.controlador = controlador;

    // Formulário
    this.formulario = document.getElementById("formulario-imc");
    this.campoNome = document.getElementById("campo-nome");
    this.campoPeso = document.getElementById("campo-peso");
    this.campoAltura = document.getElementById("campo-altura");
    this.elementoRetorno = document.getElementById("mensagem-retorno");

    // Ficha detalhada do paciente
    this.fichaPaciente = document.getElementById("ficha-paciente");
    this.exibicaoNome = document.getElementById("exibicao-nome-paciente");
    this.exibicaoClassificacao = document.getElementById("exibicao-classificacao");
    this.exibicaoValorImc = document.getElementById("exibicao-valor-imc");
    this.exibicaoMedidas = document.getElementById("exibicao-medidas");
    this.exibicaoPesoIdeal = document.getElementById("exibicao-peso-ideal");
    this.exibicaoDescricao = document.getElementById("exibicao-descricao-imc");

    // Tabela de histórico
    this.corpoTabela = document.getElementById("corpo-tabela-imc");
    this.estadoVazio = document.getElementById("estado-vazio");
    this.contadorRegistros = document.getElementById("contador-registros");
    this.botaoLimpar = document.getElementById("botao-limpar");
    this.temporizadorRetorno = null;

    this.inicializarEventos();
    this.renderizarTabela();
  }

  inicializarEventos() {
    this.formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      this.processarAvaliacao();
    });

    this.corpoTabela.addEventListener("click", (evento) => {
      const botaoVer = evento.target.closest(".botao-ver");
      if (botaoVer) {
        const paciente = this.controlador.buscarPorId(botaoVer.dataset.id);
        if (paciente) {
          this.exibirFichaPaciente(paciente);
        }
        return;
      }

      const botaoExcluir = evento.target.closest(".botao-excluir");
      if (botaoExcluir) {
        this.processarExclusao(botaoExcluir.dataset.id);
      }
    });

    this.botaoLimpar.addEventListener("click", () => {
      this.controlador.limparLista();
      this.fichaPaciente.classList.add("oculto");
      this.exibirMensagem("Lista de pacientes limpa com sucesso.", "sucesso");
      this.renderizarTabela();
    });
  }

  processarAvaliacao() {
    try {
      const nome = this.campoNome.value;
      const peso = this.campoPeso.value;
      const altura = this.campoAltura.value;

      const avaliacao = this.controlador.avaliarPaciente(nome, peso, altura);

      this.exibirFichaPaciente(avaliacao);
      this.exibirMensagem(`IMC de ${avaliacao.nome} calculado com sucesso!`, "sucesso");
      this.renderizarTabela();

      this.formulario.reset();
      this.campoNome.focus();
    } catch (erro) {
      this.exibirMensagem(erro.message, "erro");
    }
  }

  processarExclusao(id) {
    try {
      this.controlador.removerPaciente(id);
      this.exibirMensagem("Registro removido.", "sucesso");
      this.renderizarTabela();

      const restantes = this.controlador.listarPacientes();
      if (restantes.length === 0) {
        this.fichaPaciente.classList.add("oculto");
      }
    } catch (erro) {
      this.exibirMensagem(erro.message, "erro");
    }
  }

  exibirFichaPaciente(avaliacao) {
    this.fichaPaciente.classList.remove("oculto");

    this.exibicaoNome.textContent = avaliacao.nome;
    this.exibicaoClassificacao.textContent = avaliacao.informacoes.rotulo;
    this.exibicaoClassificacao.className = `etiqueta-classificacao classe-${avaliacao.informacoes.categoria}`;

    this.exibicaoValorImc.textContent = this.formatarNumero(avaliacao.imc, 2);
    this.exibicaoMedidas.textContent = `${this.formatarNumero(avaliacao.peso, 1)} kg / ${this.formatarNumero(avaliacao.altura, 2)} m`;
    this.exibicaoPesoIdeal.textContent = `${this.formatarNumero(avaliacao.faixaPeso.minimo, 1)} a ${this.formatarNumero(avaliacao.faixaPeso.maximo, 1)} kg`;
    this.exibicaoDescricao.textContent = avaliacao.informacoes.descricao;
  }

  exibirMensagem(texto, tipo) {
    this.elementoRetorno.textContent = texto;
    this.elementoRetorno.className = `mensagem-retorno ${tipo}`;

    clearTimeout(this.temporizadorRetorno);
    this.temporizadorRetorno = setTimeout(() => {
      this.elementoRetorno.classList.add("oculto");
    }, 4000);
  }

  renderizarTabela() {
    const lista = this.controlador.listarPacientes();
    this.corpoTabela.innerHTML = "";

    this.contadorRegistros.textContent = `${lista.length} ${lista.length === 1 ? "paciente" : "pacientes"}`;
    this.botaoLimpar.disabled = lista.length === 0;

    if (lista.length === 0) {
      this.estadoVazio.classList.remove("oculto");
      return;
    }

    this.estadoVazio.classList.add("oculto");

    lista.forEach((item) => {
      const linha = document.createElement("tr");

      linha.innerHTML = `
        <td><strong>${this.escaparHTML(item.nome)}</strong></td>
        <td>${this.formatarNumero(item.peso, 1)} kg / ${this.formatarNumero(item.altura, 2)} m</td>
        <td><strong>${this.formatarNumero(item.imc, 2)}</strong></td>
        <td>
          <span class="etiqueta-classificacao classe-${item.informacoes.categoria}">
            ${item.informacoes.rotulo}
          </span>
        </td>
        <td>
          <button type="button" class="botao botao-acao-tabela botao-ver" data-id="${item.id}" title="Exibir ficha completa">
            Detalhes
          </button>
          <button type="button" class="botao botao-acao-tabela botao-excluir" data-id="${item.id}" title="Remover registro">
            Excluir
          </button>
        </td>
      `;

      this.corpoTabela.appendChild(linha);
    });
  }

  formatarNumero(valor, casasDecimais) {
    return valor.toFixed(casasDecimais).replace(".", ",");
  }

  escaparHTML(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
  }
}

// Inicialização da aplicação
document.addEventListener("DOMContentLoaded", () => {
  const controle = new ControleIMC();
  new InterfaceIMC(controle);
});