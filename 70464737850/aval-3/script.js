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
    const chave = "avaliacao-3t-laboratorio-comparativo";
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
      return validarIdentificacao(dados) || validarMedidas(dados);
    }

    function lerFormulario() {
      return {
        nome: campos.nome.value.trim(),
        idade: numero(campos.idade.value),
        altura: numero(campos.altura.value),
        peso: numero(campos.peso.value)
      };
    }

    function gerarCodigo() {
      return ++ultimoCodigo;
    }

    function buscarPessoa(id) {
      return pessoas.find(pessoa => pessoa.id === id);
    }

    function adicionarPessoa(dados) {
      const pessoa = { id: gerarCodigo(), ...dados };
      pessoas.push(pessoa);
      return pessoa;
    }

    function medidaAtual(pessoa) {
      return pessoa;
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
      atualizarOpcoesComparacao();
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
    }

    function editarFicha(pessoa) {
      limparFormulario();
      idEmEdicao = pessoa.id;
      painel.querySelector("#titulo-form").textContent = "Editar ficha #" + pessoa.id;
      campos.nome.value = pessoa.nome;
      campos.idade.value = String(pessoa.idade);
      campos.altura.value = String(pessoa.altura);
      campos.peso.value = String(pessoa.peso);
      campos.nome.focus();
    }

    function salvarFicha(evento) {
      evento.preventDefault();
      const dados = lerFormulario();
      const problema = validarDados(dados);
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

    function atualizarOpcoesComparacao() {
      ["#ficha-a", "#ficha-b"].forEach(id => {
        const seletor = painel.querySelector(id);
        const anterior = Number(seletor.value);
        const primeira = elemento("option", "Selecione uma ficha");
        primeira.value = "";
        seletor.replaceChildren(primeira);
        pessoas.forEach(pessoa => {
          const opcao = elemento("option", "#" + pessoa.id + " — " + pessoa.nome);
          opcao.value = String(pessoa.id);
          seletor.append(opcao);
        });
        seletor.value = buscarPessoa(anterior) ? String(anterior) : "";
      });
      renderizarComparacao();
    }

    function renderizarComparacao() {
      const quadro = painel.querySelector("#comparacao");
      const a = buscarPessoa(Number(painel.querySelector("#ficha-a").value));
      const b = buscarPessoa(Number(painel.querySelector("#ficha-b").value));
      quadro.replaceChildren();
      if (!a || !b || a.id === b.id) {
        quadro.append(elemento("p", a && b ? "Escolha duas fichas diferentes." : "Selecione as fichas A e B."));
        return;
      }
      const grade = elemento("div", "", "grade-comparacao");
      [a, b].forEach((pessoa, indice) => {
        const ficha = elemento("article");
        ficha.append(elemento("h3", (indice ? "B · " : "A · ") + pessoa.nome));
        mostrarResultado(ficha, pessoa);
        grade.append(ficha);
      });
      const deltaIMC = resultado(b).imc - resultado(a).imc;
      quadro.append(grade, elemento("p", "Diferenças (B − A): "
        + formatar(b.altura - a.altura, 2) + " m · " + formatar(b.peso - a.peso)
        + " kg · " + formatar(deltaIMC) + " kg/m²."));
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
      exemplos.forEach((dados, indice) => adicionarPessoa({ ...dados }));
      atualizar("Quatro fichas fictícias carregadas.");
      busca.focus();
    });

    painel.querySelector("#ficha-a").addEventListener("change", renderizarComparacao);
    painel.querySelector("#ficha-b").addEventListener("change", renderizarComparacao);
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
