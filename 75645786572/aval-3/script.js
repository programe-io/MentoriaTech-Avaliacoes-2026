
function publicar() {
  const nome = document.getElementById("nome").value.trim();
  const texto = document.getElementById("texto").value.trim();
  const imagem = document.getElementById("imagem").value.trim();

  if (!nome || !texto) {
    alert("Digite seu nome e uma publicação!");
    return;
  }

  const post = document.createElement("article");
  post.className = "post";

  const usuario = document.createElement("div");
  usuario.className = "usuario";
  usuario.textContent = "👤 " + nome;

  const mensagem = document.createElement("p");
  mensagem.textContent = texto;

  post.appendChild(usuario);
  post.appendChild(mensagem);

  if (imagem) {
    try {
      const url = new URL(imagem);
      if (url.protocol !== "https:" && url.protocol !== "http:") {
        throw new Error("URL inválida");
      }

      const foto = document.createElement("img");
      foto.src = url.href;
      foto.alt = "Imagem da publicação";
      post.appendChild(foto);
    } catch {
      alert("Digite um link de imagem válido.");
      return;
    }
  }

  const acoes = document.createElement("div");
  acoes.innerHTML = `
    <button onclick="curtir(this)">♡ Curtir <span>0</span></button>
    <button onclick="comentar(this)">💬 Comentar</button>
    <div class="comentarios"></div>
  `;

  post.appendChild(acoes);

  document.getElementById("publicacoes").prepend(post);

  document.getElementById("nome").value = "";
  document.getElementById("texto").value = "";
  document.getElementById("imagem").value = "";
}

function curtir(botao) {
  const contador = botao.querySelector("span");
  let curtidas = Number(contador.textContent);

  curtidas++;
  contador.textContent = curtidas;
  botao.firstChild.textContent = "♥ Curtido ";
}

function comentar(botao) {
  const comentario = prompt("Escreva seu comentário:");

  if (!comentario || !comentario.trim()) return;

  const area = botao.parentElement.querySelector(".comentarios");
  const novoComentario = document.createElement("p");

  novoComentario.textContent = "💬 " + comentario.trim();
  area.appendChild(novoComentario);
}
