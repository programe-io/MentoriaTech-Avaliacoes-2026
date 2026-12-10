    const correspondeStatus =
      !statusSelecionado ||
      (statusSelecionado === "disponivel" && !livro.emprestado) ||
      (statusSelecionado === "emprestado" && livro.emprestado);

    return correspondeTexto &&
      correspondeGenero &&
      correspondeStatus;
  });

  if (filtrados.length === 0) {
    listaLivros.innerHTML =
      '<p class="vazio">Nenhum livro encontrado.</p>';
    return;
  }

  filtrados.forEach(function(livro) {
    const card = document.createElement("article");
    card.className = "livro";

    const titulo = document.createElement("h3");
    titulo.textContent = livro.titulo;

    const autor = document.createElement("p");
    autor.textContent = "Autor: " + livro.autor;

    const genero = document.createElement("p");
    genero.textContent = "Gênero: " + livro.genero;

    const status = document.createElement("span");
    status.className = livro.emprestado
      ? "status emprestado"
      : "status";

    status.textContent = livro.emprestado
      ? "Emprestado"
      : "Disponível";

    card.append(titulo, autor, genero, status);

    if (livro.emprestado) {
      const leitor = document.createElement("p");
      leitor.textContent = "Leitor: " + livro.leitor;
      card.appendChild(leitor);
    }

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "Editar";
    botaoEditar.className = "editar";
    botaoEditar.addEventListener("click", function() {
      editarLivro(livro.id);
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "excluir";
    botaoExcluir.addEventListener("click", function() {
      excluirLivro(livro.id);
    });

    const botaoEmprestimo = document.createElement("button");

    if (livro.emprestado) {
      botaoEmprestimo.textContent = "Devolver";
      botaoEmprestimo.className = "devolver";
      botaoEmprestimo.addEventListener("click", function() {
        devolverLivro(livro.id);
      });
    } else {
      botaoEmprestimo.textContent = "Emprestar";
      botaoEmprestimo.addEventListener("click", function() {
        emprestarLivro(livro.id);
      });
    }

    acoes.append(
      botaoEditar,
      botaoEmprestimo,
      botaoExcluir
    );

    card.appendChild(acoes);
    listaLivros.appendChild(card);
  });
}

function editarLivro(id) {
  const livro = livros.find(function(item) {
    return item.id === id;
  });

  if (!livro) return;

  if (livro.emprestado) {
    alert("Devolva o livro antes de editar seus dados.");
    return;
  }

  document.getElementById("idLivro").value = livro.id;
  document.getElementById("titulo").value = livro.titulo;
  document.getElementById("autor").value = livro.autor;
  document.getElementById("genero").value = livro.genero;

  tituloFormulario.textContent = "Editar livro";
  botaoSalvar.textContent = "Salvar alterações";
  botaoCancelar.hidden = false;

  formLivro.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function limparFormulario() {
  formLivro.reset();
  document.getElementById("idLivro").value = "";

  tituloFormulario.textContent = "Cadastrar novo livro";
  botaoSalvar.textContent = "Cadastrar livro";
  botaoCancelar.hidden = true;
}

botaoCancelar.addEventListener("click", limparFormulario);

function excluirLivro(id) {
  const confirmar = confirm(
    "Tem certeza de que deseja excluir este livro?"
  );

  if (!confirmar) return;

  livros = livros.filter(function(livro) {
    return livro.id !== id;
  });

  salvarDados();
  atualizarTela();
  limparFormulario();
}

function emprestarLivro(id) {
  const livro = livros.find(function(item) {
    return item.id === id;
  });

  if (!livro || livro.emprestado) return;

  const leitor = prompt("Digite o nome de quem pegou o livro:");

  if (!leitor || !leitor.trim()) {
    return;
  }

  livro.emprestado = true;
  livro.…