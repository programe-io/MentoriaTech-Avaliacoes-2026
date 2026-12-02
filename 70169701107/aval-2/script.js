const formLivro = document.getElementById("formLivro");
const listaLivros = document.getElementById("listaLivros");
const pesquisa = document.getElementById("pesquisa");
const filtroGenero = document.getElementById("filtroGenero");

let livros = [];

formLivro.addEventListener("submit", function(event) {
  event.preventDefault();

  const livro = {
    id: Date.now(),
    titulo: document.getElementById("titulo").value.trim(),
    autor: document.getElementById("autor").value.trim(),
    genero: document.getElementById("genero").value,
    emprestado: false,
    leitor: ""
  };

  livros.push(livro);
  mostrarLivros();
  formLivro.reset();
});

pesquisa.addEventListener("input", mostrarLivros);
filtroGenero.addEventListener("change", mostrarLivros);

function mostrarLivros() {
  listaLivros.innerHTML = "";

  const termo = pesquisa.value.toLowerCase();
  const generoSelecionado = filtroGenero.value;

  const filtrados = livros.filter(function(livro) {
    const correspondeTexto =
      livro.titulo.toLowerCase().includes(termo) ||
      livro.autor.toLowerCase().includes(termo);

    const correspondeGenero =
      !generoSelecionado || livro.genero === generoSelecionado;

    return correspondeTexto && correspondeGenero;
  });

  if (filtrados.length === 0) {
    listaLivros.textContent = "Nenhum livro encontrado.";
    return;
  }

  filtrados.forEach(function(livro) {
    const card = document.createElement("div");
    card.className = "livro";

    const titulo = document.createElement("h3");
    titulo.textContent = livro.titulo;

    const autor = document.createElement("p");
    autor.textContent = "Autor: " + livro.autor;

    const genero = document.createElement("p");
    genero.textContent = "Gênero: " + livro.genero;

    const status = document.createElement("p");
    status.className = livro.emprestado
      ? "status emprestado"
      : "status";

    status.textContent = livro.emprestado
      ? "Emprestado para: " + livro.leitor
      : "Disponível";

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoEmprestimo = document.createElement("button");

    if (livro.emprestado) {
      botaoEmprestimo.textContent = "Registrar devolução";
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

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "excluir";
    botaoExcluir.addEventListener("click", function() {
      excluirLivro(livro.id);
    });

    acoes.append(botaoEmprestimo, botaoExcluir);
    card.append(titulo, autor, genero, status, acoes);
    listaLivros.appendChild(card);
  });
}

function emprestarLivro(id) {
  const leitor = prompt("Digite o nome de quem pegou o livro:");

  if (!leitor || !leitor.trim()) {
    return;
  }

  const livro = livros.find(function(item) {
    return item.id === id;
  });

  if (livro && !livro.emprestado) {
    livro.emprestado = true;
    livro.leitor = leitor.trim();
    mostrarLivros();
  }
}

function devolverLivro(id) {
  const livro = livros.find(function(item) {
    return item.id === id;
  });

  if (livro) {
    livro.emprestado = false;
    livro.leitor = "";
    mostrarLivros();
  }
}

function excluirLivro(id) {
  livros = livros.filter(function(livro) {
    return livro.id !== id;
  });

  mostrarLivros();
}

mostrarLivros();