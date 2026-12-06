(function () {
  function iniciarEstoque() {
    const chave = "avaliacao-estoque-hortifruti";
    const grupos = ["Frutas", "Verduras", "Legumes"];
    const tituloCadastro = "Cadastrar produto";
    const formProduto = document.querySelector("#form-produto");
    const formMovimento = document.querySelector("#form-movimento");
    const camposProduto = formProduto.elements;
    const camposMovimento = formMovimento.elements;
    const lista = document.querySelector("#lista");
    const mensagem = document.querySelector("#mensagem");
    const tituloFormulario = document.querySelector("#titulo-formulario");
    const campoQuantidade = document.querySelector("#campo-quantidade");
    const botaoSalvar = document.querySelector("#salvar-produto");
    const botaoCancelar = document.querySelector("#cancelar");
    const confirmacao = document.querySelector("#confirmacao");
    const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

    let produtos = [];
    let proximoCodigo = 1;
    let codigoEmEdicao = null;
    let codigoParaExcluir = null;

    try {
      const salvo = JSON.parse(localStorage.getItem(chave));
      if (salvo && Array.isArray(salvo.produtos) && Number.isSafeInteger(salvo.proximoCodigo)) {
        produtos = salvo.produtos;
        proximoCodigo = salvo.proximoCodigo;
      }
    } catch {
      // A prévia pode bloquear o acesso ao armazenamento do navegador.
    }

    function mostrarMensagem(texto, erro = false) {
      mensagem.textContent = texto;
      mensagem.classList.toggle("erro", erro);
    }

    function salvarEstoque(texto) {
      listarProdutos();

      try {
        localStorage.setItem(chave, JSON.stringify({ produtos, proximoCodigo }));
        mostrarMensagem(texto);
      } catch {
        mostrarMensagem(texto + " A alteração vale nesta sessão.");
      }
    }

    function validarProduto(descricao, grupo, valor) {
      if (descricao.length < 5 || descricao.length > 80) {
        throw new Error("A descrição deve ter de 5 a 80 caracteres.");
      }
      if (!grupos.includes(grupo)) {
        throw new Error("Selecione uma opção válida.");
      }
      if (!Number.isFinite(valor) || valor < 0 || valor > 999999.99) {
        throw new Error("Informe um preço de R$ 0,00 a R$ 999.999,99.");
      }
    }

    function validarQuantidade(quantidade) {
      if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 999999) {
        throw new Error("Informe uma quantidade inteira entre 1 e 999.999.");
      }
    }

    function buscarProduto(codigo) {
      const produto = produtos.find(item => item.codigo === codigo);
      if (!produto) {
        throw new Error("Nenhum item encontrado com esse código.");
      }
      return produto;
    }

    function cadastrarProduto(descricao, grupo, quantidade, valor) {
      validarProduto(descricao, grupo, valor);
      validarQuantidade(quantidade);

      produtos.push({ codigo: proximoCodigo, descricao, grupo, quantidade, valor });
      proximoCodigo++;
    }

    function atualizarProduto(codigo, descricao, grupo, valor) {
      validarProduto(descricao, grupo, valor);
      const produto = buscarProduto(codigo);
      produto.descricao = descricao;
      produto.grupo = grupo;
      produto.valor = valor;
    }

    function movimentarEstoque(codigo, tipo, unidades) {
      validarQuantidade(unidades);
      const produto = buscarProduto(codigo);
      const saldo = tipo === "entrada"
        ? produto.quantidade + unidades
        : produto.quantidade - unidades;

      if (saldo < 0) {
        throw new Error("A saída é maior que a quantidade em estoque.");
      }
      if (saldo > 999999) {
        throw new Error("O estoque pode ter até 999.999 unidades por item.");
      }

      produto.quantidade = saldo;
    }

    function limparFormulario() {
      codigoEmEdicao = null;
      formProduto.reset();
      tituloFormulario.textContent = tituloCadastro;
      botaoSalvar.textContent = "Cadastrar";
      campoQuantidade.hidden = false;
      camposProduto.quantidade.disabled = false;
      botaoCancelar.hidden = true;
    }

    function iniciarEdicao(produto) {
      codigoEmEdicao = produto.codigo;
      tituloFormulario.textContent = "Editar item " + produto.codigo;
      camposProduto.descricao.value = produto.descricao;
      camposProduto.grupo.value = produto.grupo;
      camposProduto.valor.value = produto.valor;
      campoQuantidade.hidden = true;
      camposProduto.quantidade.disabled = true;
      botaoSalvar.textContent = "Salvar edição";
      botaoCancelar.hidden = false;
      mostrarMensagem("");
      camposProduto.descricao.focus();
    }

    function pedirConfirmacao(produto) {
      codigoParaExcluir = produto.codigo;
      document.querySelector("#nome-exclusao").textContent = produto.descricao;
      confirmacao.returnValue = "";
      confirmacao.showModal();
    }

    function excluirProduto(codigo) {
      produtos = produtos.filter(item => item.codigo !== codigo);
      if (codigoEmEdicao === codigo) {
        limparFormulario();
      }
      salvarEstoque("Item excluído.");
      camposProduto.descricao.focus();
    }

    function adicionarCelula(linha, texto) {
      linha.insertCell().textContent = texto;
    }

    function listarProdutos() {
      const ordem = document.querySelector("#ordem").value;
      const exibidos = produtos.slice();

      if (ordem === "menor") {
          exibidos.sort((a, b) => a.valor - b.valor);
      }
      if (ordem === "maior") {
          exibidos.sort((a, b) => b.valor - a.valor);
      }

      lista.replaceChildren();
      document.querySelector("#lista-vazia").hidden = exibidos.length > 0;
      document.querySelector("#lista-vazia").textContent = produtos.length
        ? "Nenhum item corresponde ao filtro."
        : "Nenhum item cadastrado.";

      for (const produto of exibidos) {
        const linha = lista.insertRow();
        adicionarCelula(linha, produto.codigo);
        adicionarCelula(linha, produto.descricao);
        adicionarCelula(linha, produto.grupo);
        adicionarCelula(linha, produto.quantidade);
        adicionarCelula(linha, moeda.format(produto.valor));
        const acoes = document.createElement("div");
        linha.insertCell().append(acoes);
        acoes.className = "acoes";

        const editar = document.createElement("button");
        editar.type = "button";
        editar.className = "secundario";
        editar.textContent = "Editar";
        editar.addEventListener("click", () => iniciarEdicao(produto));

        const excluir = document.createElement("button");
        excluir.type = "button";
        excluir.className = "excluir";
        excluir.textContent = "Excluir";
        excluir.addEventListener("click", () => pedirConfirmacao(produto));

        acoes.append(editar, excluir);
      }

    }

    formProduto.addEventListener("submit", event => {
      event.preventDefault();
      const descricao = camposProduto.descricao.value.trim();
      const grupo = camposProduto.grupo.value;
      const valor = camposProduto.valor.valueAsNumber;

      try {
        if (codigoEmEdicao === null) {
          cadastrarProduto(descricao, grupo, camposProduto.quantidade.valueAsNumber, valor);
          salvarEstoque("Item cadastrado com o código " + (proximoCodigo - 1) + ".");
        } else {
          atualizarProduto(codigoEmEdicao, descricao, grupo, valor);
          salvarEstoque("Item atualizado.");
        }
        limparFormulario();
        camposProduto.descricao.focus();
      } catch (erro) {
        mostrarMensagem(erro.message, true);
      }
    });

    formMovimento.addEventListener("submit", event => {
      event.preventDefault();

      try {
        const codigo = camposMovimento.codigo.valueAsNumber;
        const tipo = camposMovimento.tipo.value;
        movimentarEstoque(codigo, tipo, camposMovimento.unidades.valueAsNumber);
        camposMovimento.unidades.value = "";
        salvarEstoque("Movimento registrado.");
      } catch (erro) {
        mostrarMensagem(erro.message, true);
      }
    });

    confirmacao.addEventListener("close", () => {
      if (confirmacao.returnValue === "excluir") {
        excluirProduto(codigoParaExcluir);
      }
    });

    botaoCancelar.addEventListener("click", () => {
      limparFormulario();
      camposProduto.descricao.focus();
    });

    document.querySelector("#ordem").addEventListener("change", listarProdutos);
    listarProdutos();
  }

  // Funciona com o JavaScript inserido antes ou depois do HTML.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarEstoque);
  } else {
    iniciarEstoque();
  }
})();
