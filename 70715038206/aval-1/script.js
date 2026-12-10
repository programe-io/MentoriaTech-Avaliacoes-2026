const formLivro = document.getElementById("formLivro");
const listaLivros = document.getElementById("listaLivros");

let livros = [];

formLivro.addEventListener("submit", function(event) {
  event.preventDefault();

  const livro = {
    id: Date.now(),
    titulo: document.getElementById("titulo").value.trim(),
    autor: document.getElementById("autor").value.trim(),
    genero: document.getElementById("genero").value
  };

  livros.push(livro);
  mostrarLivros();

  formLivro.reset();
});

function mostrarLivros() {
  listaLivros.innerHTML = "";

  if (livros.length === 0) {
    listaLivros.innerHTML = "<p>Nenhum livro cadastrado.</p>";
    return;
  }

  livros.forEach(function(livro) {
    const card = document.createElement("div");
    card.className = "livro";

    const titulo = document.createElement("h3");
    titulo.textContent = livro.titulo;

    const autor = document.createElement("p");
    autor.textContent = "Autor: " + livro.autor;

    const genero = document.createElement("p");
    genero.textContent = "Gênero: " + livro.genero;

    const botao = document.createElement("button");
    botao.textContent = "Excluir";
    botao.className = "excluir";
    botao.addEventListener("click", function() {
      excluirLivro(livro.id);
    });

    card.append(titulo, autor, genero, botao);
    listaLivros.appendChild(card);
  });
}

function excluirLivro(id) {
  livros = livros.filter(function(livro) {
    return livro.id !== id;
  });

  mostrarLivros();
}

mostrarLivros();