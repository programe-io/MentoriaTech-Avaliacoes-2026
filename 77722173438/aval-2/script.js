
const botaoPublicar = document.getElementById("publicar");
const lista = document.getElementById("lista-publicacoes");

botaoPublicar.addEventListener("click", function() {
  const usuario = document.getElementById("usuario").value.trim();
  const texto = document.getElementById("texto-publicacao").value.trim();

  if (usuario === "" || texto === "") {
    alert("Preencha seu nome e sua publicação!");
    return;
  }

  const post = document.createElement("article");
  post.className = "post";

  const perfil = document.createElement("div");
  perfil.className = "perfil";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = "👤";

  const informacoes = document.createElement("div");
  const nome = document.createElement("h3");
  nome.textContent = usuario;

  const data = document.createElement("small");
  data.textContent = "Agora";

  informacoes.append(nome, data);
  perfil.append(avatar, informacoes);

  const mensagem = document.createElement("p");
  mensagem.textContent = texto;

  const acoes = document.createElement("div");
  acoes.className = "acoes";

  const curtir = document.createElement("button");
  curtir.className = "curtir";
  curtir.innerHTML = "❤️ Curtir <span>0</span>";

  const comentar = document.createElement("button");
  comentar.className = "comentario";
  comentar.textContent = "💬 Comentar";

  const comentarios = document.createElement("div");
  comentarios.className = "comentarios";

  acoes.append(curtir, comentar);
  post.append(perfil, mensagem, acoes, comentarios);

  lista.prepend(post);

  document.getElementById("usuario").value = "";
  document.getElementById("texto-publicacao").value = "";
});

lista.addEventListener("click", function(event) {
  if (event.target.closest(".curtir")) {
    const botao = event.target.closest(".curtir");
    const contador = botao.querySelector("span");

    let quantidade = Number(contador.textContent);

    if (botao.classList.contains("ativo")) {
      quantidade--;
      botao.classList.remove("ativo");
    } else {
      quantidade++;
      botao.classList.add("ativo");
    }

    contador.textContent = quantidade;
  }

  if (event.target.closest(".comentario")) {
    const botao = event.target.closest(".comentario");
    const post = botao.closest(".post");
    const comentarios = post.querySelector(".comentarios");

    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {
      const novoComentario = document.createElement("div");
      novoComentario.className = "comentario-item";
      novoComentario.textContent = texto.trim();

      comentarios.appendChild(novoComentario);
    }
  }
});
