
const feed = document.getElementById("feed");

function criarPost(nome, texto, imagem) {
  const post = document.createElement("article");
  post.className = "post";

  const cabecalho = document.createElement("div");
  cabecalho.className = "post-cabecalho";

  const avatar = document.createElement("div");
  avatar.className = "post-avatar";
  avatar.textContent = "👤";

  const usuario = document.createElement("h3");
  usuario.textContent = nome;

  cabecalho.appendChild(avatar);
  cabecalho.appendChild(usuario);

  const foto = document.createElement("div");
  foto.className = "imagem-post";
  foto.textContent = imagem;

  const mensagem = document.createElement("p");
  mensagem.textContent = texto;

  const botao = document.createElement("button");
  botao.className = "curtir";

  let curtidas = 0;
  botao.textContent = "❤️ Curtir 0";

  botao.onclick = function() {
    curtidas++;
    botao.textContent = "❤️ Curtir " + curtidas;
  };

  post.appendChild(cabecalho);
  post.appendChild(foto);
  post.appendChild(mensagem);
  post.appendChild(botao);

  return post;
}

function publicar() {
  const nome = document.getElementById("nome").value.trim();
  const texto = document.getElementById("texto").value.trim();

  if (!nome || !texto) {
    alert("Preencha seu nome e sua publicação!");
    return;
  }

  feed.prepend(criarPost(nome, texto, "📸"));

  document.getElementById("nome").value = "";
  document.getElementById("texto").value = "";
}

function mudarTema() {
  document.body.classList.toggle("escuro");
}

feed.appendChild(criarPost(
  "João Silva",
  "Aproveitando um dia maravilhoso! ☀️",
  "🌅"
));
