
const feed = document.getElementById("feed");

function criarPost(nome, mensagem) {
  const post = document.createElement("div");
  post.className = "post";

  const titulo = document.createElement("h3");
  titulo.textContent = nome;

  const texto = document.createElement("p");
  texto.textContent = mensagem;

  const botao = document.createElement("button");
  botao.className = "curtir";

  let curtidas = 0;
  botao.textContent = "❤️ Curtir 0";

  botao.onclick = function() {
    curtidas++;
    botao.textContent = "❤️ Curtir " + curtidas;
  };

  post.appendChild(titulo);
  post.appendChild(texto);
  post.appendChild(botao);

  return post;
}

function publicar() {
  const nome = document.getElementById("nome").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !mensagem) {
    alert("Preencha todos os campos!");
    return;
  }

  feed.prepend(criarPost(nome, mensagem));

  document.getElementById("nome").value = "";
  document.getElementById("mensagem").value = "";
}

feed.appendChild(criarPost(
  "João Silva",
  "Olá pessoal! Bem-vindos ao meu feed! 😀"
));

feed.appendChild(criarPost(
  "Maria Souza",
  "Hoje foi um dia incrível! ☀️"
));
