
const feed = document.getElementById("feed");
const botao = document.getElementById("publicar");

botao.addEventListener("click", function() {
  const nome = document.getElementById("nome").value.trim();
  const legenda = document.getElementById("legenda").value.trim();

  if (!nome || !legenda) {
    alert("Preencha seu nome e a legenda!");
    return;
  }

  const post = document.createElement("article");
  post.className = "post";

  const cabecalho = document.createElement("div");
  cabecalho.className = "post-header";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = "👤";

  const perfil = document.createElement("div");
  const usuario = document.createElement("strong");
  usuario.textContent = nome;

  const horario = document.createElement("small");
  horario.textContent = "Agora";

  perfil.append(usuario, horario);
  cabecalho.append(avatar, perfil);

  const foto = document.createElement("div");
  foto.className = "foto foto1";
  foto.textContent = "✨ Novo momento!";

  const acoes = document.createElement("div");
  acoes.className = "post-actions";

  const curtir = document.createElement("button");
  curtir.className = "like";
  curtir.innerHTML = '♡ <span>0</span>';

  const comentar = document.createElement("button");
  comentar.className = "comment";
  comentar.textContent = "💬";

  const compartilhar = document.createElement("button");
  compartilhar.className = "share";
  compartilhar.textContent = "➤";

  acoes.append(curtir, comentar, compartilhar);

  const texto = document.createElement("p");
  texto.className = "legenda";

  const nomeLegenda = document.createElement("strong");
  nomeLegenda.textContent = nome + " ";

  texto.append(nomeLegenda, document.createTextNode(legenda));

  const comentarios = document.createElement("div");
  comentarios.className = "comentarios";

  post.append(cabecalho, foto, acoes, texto, comentarios);
  feed.prepend(post);

  document.getElementById("nome").value = "";
  document.getElementById("legenda").value = "";
});

feed.addEventListener("click", function(event) {
  const botao = event.target.closest("button");

  if (!botao) return;

  if (botao.classList.contains("like")) {
    const contador = botao.querySelector("span");
    let numero = Number(contador.textContent);

    if (botao.classList.contains("liked")) {
      numero--;
      botao.classList.remove("liked");
    } else {
      numero++;
      botao.classList.add("liked");
    }

    contador.textContent = numero;
    botao.firstChild.textContent =
      botao.classList.contains("liked") ? "♥ " : "♡ ";
  }

  if (botao.classList.contains("comment")) {
    const post = botao.closest(".post");
    const comentarios = post.querySelector(".comentarios");

    const resposta = prompt("Escreva seu comentário:");

    if (resposta && resposta.trim()) {
      const item = document.createElement("div");
      item.className = "comentario-item";
      item.textContent = resposta.trim();
      comentarios.appendChild(item);
    }
  }

  if (botao.classList.contains("share")) {
    alert("Obrigado por compartilhar esta publicação!");
  }
});
