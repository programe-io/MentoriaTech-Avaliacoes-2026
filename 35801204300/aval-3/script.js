(function () {
  function iniciar() {
    const painel = document.querySelector("#fichas-imc");
    if (!painel || painel.dataset.iniciado) return;
    painel.dataset.iniciado = "sim";

    const formulario = painel.querySelector("#form-ficha");
    const campos = formulario.elements;
    const mensagem = painel.querySelector("#mensagem");
    const erro = painel.querySelector("#erro");
    const tabela = painel.querySelector("#lista");
    const busca = painel.querySelector("#busca");
    const filtro = painel.querySelector("#filtro");
    const ordem = painel.querySelector("#ordem");
    const modal = painel.querySelector("#modal-ficha");
    const chave = "avaliacao-3t-historico-de-medicoes";
    const faixas = [
      { limite: 18.5, texto: "Abaixo do peso", classe: "abaixo" },
      { limite: 25, texto: "Peso normal", classe: "normal" },
      { limite: 30, texto: "Sobrepeso", classe: "sobrepeso" },
      { limite: 35, texto: "Obesidade grau I", classe: "grau1" },
      { limite: 40, texto: "Obesidade grau II", classe: "grau2" },
      { limite: Infinity, texto: "Obesidade grau III", classe: "grau3" },
      { texto: "Sem faixa adulta", classe: "sem-faixa" }
    ];
    let pessoas = [];
    let ultimoCodigo = 0;
    let idEmEdicao = null;
    let idAberto = null;
    let acaoModal = "";

    // Regras de negócio.
    function calcularIMC(peso, altura) {
      return peso / (altura ** 2);
    }

    function classificarIMC(imc, idade) {
      if (idade < 20) return faixas[6];
      return faixas.find(faixa => imc < faixa.limite);
    }

    function formatar(valor, casas = 1) {
      return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
      });
    }

    function numero(texto) {
      const valor = texto.trim();
      if (!/^\d+(?:[.,]\d+)?$/.test(valor)) return NaN;
      return Number(valor.replace(",", "."));
    }

    function normalizar(texto) {
      return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    }

    function validarIdentificacao({ nome, idade }) {
      if (typeof nome !== "string" || nome.length > 50 || (nome.match(/\p{L}/gu) || []).length < 2) {
        return "Digite um nome fictício com pelo menos duas letras e até 50 caracteres.";
      }
      if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        return "A idade deve ser um número inteiro entre 1 e 120.";
      }
      return "";
    }

    function validarMedidas({ altura, peso }) {
      if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        return "Informe uma altura entre 0,50 m e 2,50 m.";
      }
      if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        return "Informe um peso entre 2,0 kg e 500,0 kg.";
      }
      return "";
    }

    function validarDados(dados) {
      return validarIdentificacao(dados) || validarMedidas(dados) || validarData(dados.data);
    }

    function lerFormulario() {
      return {
        nome: campos.nome.value.trim(),
        idade: numero(campos.idade.value),
        altura: numero(campos.altura.value),
        peso: numero(campos.peso.value),
        data: campos.data.value
      };
    }

    function gerarCodigo() {
      return ++ultimoCodigo;
    }

    function buscarPessoa(id) {
      return pessoas.find(pessoa => pessoa.id === id);
    }

    function adicionarPessoa(dados) {
      const pessoa = { id: gerarCodigo(), ...dados, medicoes: [] };
      pessoas.push(pessoa);
      return pessoa;
    }

    function medidaAtual(pessoa) {
      return medicoesDaPessoa(pessoa).at(-1);
    }

    function resultado(pessoa) {
      const medida = medidaAtual(pessoa);
      const imc = calcularIMC(medida.peso, medida.altura);
      return { imc, faixa: classificarIMC(imc, pessoa.idade), medida };
    }

    // Persistência e recuperação do contador.
    function carregarPessoas() {
      try {
        const salvo = JSON.parse(localStorage.getItem(chave));
        if (!salvo) return;
        if (!Array.isArray(salvo.pessoas)) throw new Error("Formato inválido.");
        pessoas = salvo.pessoas.filter(pessoa => pessoa && Number.isSafeInteger(pessoa.id)
          && pessoa.id > 0 && !validarDados(pessoa));
        ultimoCodigo = Number.isSafeInteger(salvo.ultimoCodigo) ? Math.max(0, salvo.ultimoCodigo) : 0;
        pessoas.forEach(pessoa => { ultimoCodigo = Math.max(ultimoCodigo, pessoa.id); });
      } catch {
        avisar("Não foi possível ler os dados salvos. Você pode usar a ficha nesta sessão.");
      }
    }

    function salvar() {
      try {
        localStorage.setItem(chave, JSON.stringify({ pessoas, ultimoCodigo }));
        return true;
      } catch {
        return false;
      }
    }

    function avisar(texto) {
      mensagem.textContent = texto;
    }

    function atualizar(texto) {
      const persistiu = salvar();
      renderizar();
      avisar(persistiu ? texto : texto + " Os dados ficaram disponíveis nesta sessão.");
    }

    function mostrarErro(texto) {
      erro.textContent = texto;
      erro.hidden = !texto;
    }

    // Interface.
    function elemento(tag, texto = "", classe = "") {
      const no = document.createElement(tag);
      no.textContent = texto;
      if (classe) no.className = classe;
      return no;
    }

    function botao(texto, acao, classe = "secundario") {
      const no = elemento("button", texto, classe);
      no.type = "button";
      no.addEventListener("click", acao);
      return no;
    }

    function selo(faixa) {
      return elemento("span", faixa.texto, "selo " + faixa.classe);
    }

    function criarCelula(linha, conteudo) {
      const td = elemento("td");
      if (typeof conteudo === "string") td.textContent = conteudo;
      else td.append(conteudo);
      linha.append(td);
    }

    function criarLinha(pessoa) {
      const linha = elemento("tr");
      linha.dataset.id = String(pessoa.id);
      const { imc, faixa, medida } = resultado(pessoa);
      criarCelula(linha, "#" + pessoa.id);
      criarCelula(linha, pessoa.nome);
      criarCelula(linha, pessoa.idade + " anos");
      criarCelula(linha, formatar(medida.altura, 2) + " m");
      criarCelula(linha, formatar(medida.peso) + " kg");
      criarCelula(linha, formatar(imc));
      criarCelula(linha, selo(faixa));
      const acoes = elemento("div", "", "acoes");
      acoes.append(
        botao("Ver ficha", () => abrirFicha(pessoa.id, "detalhe")),
        botao("Editar", () => editarFicha(pessoa)),
        botao("Excluir", () => abrirFicha(pessoa.id, "excluir"))
      );
      criarCelula(linha, acoes);
      return linha;
    }

    function registrosVisiveis() {
      const termo = normalizar(busca.value);
      const selecionados = pessoas.filter(pessoa => {
        const corresponde = normalizar(pessoa.nome).includes(termo)
          || ("#" + pessoa.id).includes(termo);
        return corresponde && (!filtro.value || resultado(pessoa).faixa.classe === filtro.value);
      });
      if (ordem.value === "nome") {
        selecionados.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR") || a.id - b.id);
      } else if (ordem.value === "imc") {
        selecionados.sort((a, b) => resultado(b).imc - resultado(a).imc || a.id - b.id);
      } else {
        selecionados.sort((a, b) => b.id - a.id);
      }
      return selecionados;
    }

    function renderizar() {
      const visiveis = registrosVisiveis();
      tabela.replaceChildren();
      painel.querySelector("#carregar-exemplos").hidden = pessoas.length > 0;
      painel.querySelector("#resumo-lista").textContent = visiveis.length + " de " + pessoas.length + " ficha(s)";
      if (visiveis.length === 0) {
        const linha = elemento("tr");
        const vazio = elemento("td", pessoas.length ? "Nenhum resultado para os filtros." : "Nenhuma ficha cadastrada.", "vazio");
        vazio.colSpan = 8;
        linha.append(vazio);
        tabela.append(linha);
      }
      visiveis.forEach(pessoa => tabela.append(criarLinha(pessoa)));
    }

    function mostrarResultado(destino, pessoa) {
      const { imc, faixa, medida } = resultado(pessoa);
      const lista = elemento("dl", "", "metricas");
      [
        ["Idade", pessoa.idade + " anos"],
        ["Altura", formatar(medida.altura, 2) + " m"],
        ["Peso", formatar(medida.peso) + " kg"],
        ["IMC", formatar(imc) + " kg/m²"]
      ].forEach(([rotulo, valor]) => {
        const grupo = elemento("div");
        grupo.append(elemento("dt", rotulo), elemento("dd", valor));
        lista.append(grupo);
      });
      destino.append(lista, selo(faixa));
    }

    function abrirFicha(id, acao) {
      const pessoa = buscarPessoa(id);
      if (!pessoa) return;
      idAberto = id;
      acaoModal = acao;
      modal.querySelector("#titulo-modal").textContent = acao === "excluir" ? "Excluir ficha?" : "Ficha #" + id;
      const conteudo = modal.querySelector("#conteudo-modal");
      conteudo.replaceChildren(elemento("p", pessoa.nome, "nome-ficha"));
      if (acao === "detalhe") {
        mostrarResultado(conteudo, pessoa);
        mostrarHistorico(conteudo, pessoa);
      } else {
        conteudo.append(elemento("p", "A ficha será removida da lista e dos dados salvos neste navegador."));
      }
      modal.querySelector("#confirmar-exclusao").hidden = acao !== "excluir";
      modal.querySelector("#fechar-modal").textContent = acao === "excluir" ? "Cancelar" : "Fechar";
      if (!modal.open) modal.showModal();
    }

    function limparFormulario() {
      idEmEdicao = null;
      formulario.reset();
      painel.querySelector("#titulo-form").textContent = "Nova ficha";
      mostrarErro("");
      campos.data.value = dataAnterior(0);
    }

    function editarFicha(pessoa) {
      limparFormulario();
      idEmEdicao = pessoa.id;
      painel.querySelector("#titulo-form").textContent = "Editar ficha #" + pessoa.id;
      campos.nome.value = pessoa.nome;
      campos.idade.value = String(pessoa.idade);
      campos.altura.value = String(pessoa.altura);
      campos.peso.value = String(pessoa.peso);
      campos.data.value = pessoa.data;
      campos.nome.focus();
    }

    function salvarFicha(evento) {
      evento.preventDefault();
      const dados = lerFormulario();
      const problema = validarDados(dados) || validarDataInicial(dados.data);
      mostrarErro(problema);
      if (problema) return;
      if (idEmEdicao === null) {
        const pessoa = adicionarPessoa(dados);
        atualizar("Ficha #" + pessoa.id + " cadastrada.");
      } else {
        const pessoa = buscarPessoa(idEmEdicao);
        if (!pessoa) {
          mostrarErro("Essa ficha não está mais disponível.");
          return;
        }
        Object.assign(pessoa, dados);
        atualizar("Ficha #" + pessoa.id + " atualizada.");
      }
      limparFormulario();
      campos.nome.focus();
    }

    function dataAnterior(dias) {
      const data = new Date();
      data.setDate(data.getDate() - dias);
      const mes = String(data.getMonth() + 1).padStart(2, "0");
      const dia = String(data.getDate()).padStart(2, "0");
      return data.getFullYear() + "-" + mes + "-" + dia;
    }

    function validarData(data) {
      if (typeof data !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data)) return "Informe uma data válida.";
      const valor = new Date(data + "T00:00:00Z");
      if (!Number.isFinite(valor.getTime()) || valor.toISOString().slice(0, 10) !== data
          || data < "1900-01-01" || data > dataAnterior(0)) {
        return "Informe uma data válida entre 1900 e hoje.";
      }
      return "";
    }

    function medicoesDaPessoa(pessoa) {
      const inicio = { data: pessoa.data, altura: pessoa.altura, peso: pessoa.peso };
      const extras = Array.isArray(pessoa.medicoes) ? pessoa.medicoes.filter(medida =>
        medida && !validarMedidas(medida) && !validarData(medida.data) && medida.data >= pessoa.data) : [];
      return [inicio, ...extras].sort((a, b) => a.data.localeCompare(b.data));
    }

    function validarDataInicial(data) {
      const pessoa = buscarPessoa(idEmEdicao);
      const primeiraExtra = pessoa && medicoesDaPessoa(pessoa)[1];
      return primeiraExtra && data > primeiraExtra.data
        ? "A medição inicial deve ocorrer até a data da primeira medição adicional." : "";
    }

    function medidaCampo(form, rotulo, nome, tipo, padrao = "") {
      const label = elemento("label", rotulo);
      const entrada = elemento("input");
      entrada.name = nome;
      entrada.type = tipo;
      if (tipo === "date") entrada.max = dataAnterior(0);
      else entrada.inputMode = "decimal";
      entrada.value = padrao;
      label.append(entrada);
      form.append(label);
      return entrada;
    }

    function mostrarHistorico(destino, pessoa) {
      const medicoes = medicoesDaPessoa(pessoa);
      const primeira = medicoes[0];
      const ultima = medicoes.at(-1);
      destino.append(elemento("h3", "Linha do tempo", "subtitulo"));
      const lista = elemento("ol", "", "linha-tempo");
      medicoes.forEach(({ data, altura, peso }) => {
        const dia = data.split("-").reverse().join("/");
        const imc = calcularIMC(peso, altura);
        lista.append(elemento("li", dia + " · " + formatar(altura, 2) + " m · "
          + formatar(peso) + " kg · IMC " + formatar(imc)));
      });
      destino.append(lista);
      if (medicoes.length > 1) {
        const diferencaIMC = calcularIMC(ultima.peso, ultima.altura) - calcularIMC(primeira.peso, primeira.altura);
        const diferencaPeso = ultima.peso - primeira.peso;
        destino.append(elemento("p", "Variação da primeira à última: "
          + formatar(diferencaPeso) + " kg · " + formatar(diferencaIMC) + " kg/m²."));
      }

      const form = elemento("form", "", "form-historico");
      const camposMedicao = elemento("div", "", "campos");
      const data = medidaCampo(camposMedicao, "Data", "dataMedicao", "date", dataAnterior(0));
      const altura = medidaCampo(camposMedicao, "Altura (m)", "alturaMedicao", "text", String(ultima.altura));
      const peso = medidaCampo(camposMedicao, "Peso (kg)", "pesoMedicao", "text");
      const botaoRegistrar = elemento("button", "Adicionar medição");
      botaoRegistrar.type = "submit";
      const erroMedicao = elemento("p", "", "erro-historico");
      erroMedicao.setAttribute("role", "alert");
      form.append(camposMedicao, botaoRegistrar, erroMedicao);
      destino.append(form);

      form.addEventListener("submit", evento => {
        evento.preventDefault();
        const medicao = { data: data.value, altura: numero(altura.value), peso: numero(peso.value) };
        const problema = validarMedidas(medicao) || validarData(medicao.data)
          || (medicao.data < pessoa.data ? "A data deve ser igual ou posterior à data inicial." : "");
        erroMedicao.textContent = problema;
        if (problema) return;
        pessoa.medicoes = [...medicoes.slice(1), medicao];
        atualizar("Medição adicionada à ficha #" + pessoa.id + ".");
        abrirFicha(pessoa.id, "detalhe");
        modal.querySelector("#titulo-modal").focus();
      });
    }

    formulario.addEventListener("submit", salvarFicha);
    painel.querySelector("#cancelar").addEventListener("click", () => {
      limparFormulario();
      campos.nome.focus();
    });
    busca.addEventListener("input", renderizar);
    filtro.addEventListener("change", renderizar);
    ordem.addEventListener("change", renderizar);
    painel.querySelector("#fechar-modal").addEventListener("click", () => modal.close());

    painel.querySelector("#confirmar-exclusao").addEventListener("click", () => {
      if (acaoModal !== "excluir" || !buscarPessoa(idAberto)) return;
      pessoas = pessoas.filter(pessoa => pessoa.id !== idAberto);
      if (idEmEdicao === idAberto) limparFormulario();
      modal.close();
      atualizar("Ficha excluída.");
      busca.focus();
    });

    painel.querySelector("#carregar-exemplos").addEventListener("click", () => {
      if (pessoas.length) return;
      const exemplos = [
        { nome: "Ana Exemplo", idade: 31, altura: 1.70, peso: 65 },
        { nome: "Bruno Modelo", idade: 42, altura: 1.76, peso: 88 },
        { nome: "Célia Demonstração", idade: 25, altura: 1.62, peso: 76 },
        { nome: "Davi Ilustração", idade: 17, altura: 1.69, peso: 61 }
      ];
      exemplos.forEach((dados, indice) => adicionarPessoa({ ...dados, data: dataAnterior(indice + 1) }));
      atualizar("Quatro fichas fictícias carregadas.");
      busca.focus();
    });

    carregarPessoas();
    limparFormulario();
    renderizar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
