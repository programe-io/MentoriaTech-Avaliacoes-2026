
// LISTA DE VÍDEOS
let videos = [
  {
    usuario: "@curiosidades",
    titulo: "Curiosidades do mundo",
    descricao: "Conheça coisas incríveis! 🌎",
    emoji: "🌎",
    curtidas: 120
  },
  {
    usuario: "@receitas",
    titulo: "Receitas deliciosas",
    descricao: "Pequenos momentos, grandes sabores! 🍓",
    emoji: "🍓",
    curtidas: 85
  },
  {
    usuario: "@estudos",
    titulo: "Dicas de estudos",
    descricao: "Aprenda algo novo todos os dias! 📚",
    emoji: "📚",
    curtidas: 205
  }
];

// LISTAS DE INTERAÇÃO
let seguindo = [];
let favoritos = [];
let comentarios = {};

// MOSTRAR OS VÍDEOS
function mostrar(lista = videos) {
  const area = document.getElementById("videos");

  area.innerHTML = "";

  lista.forEach((video) => {
    const post = document.createElement("section");

    post.className = "post";

    post.innerHTML = `
      <div class="content">
        <div class="emoji">${video.emoji}</div>
        <h2>${video.titulo}</h2>
        <p>${video.descricao}</p>
      </div>

      <div class="info">
        <strong>${video.usuario}</strong>
        <p>${video.descricao}</p>
      </div>

      <div class="actions">
        <button onclick="curtir('${video.usuario}')">♡</button>
        <small>${video.curtidas} curtidas</small>

        <button onclick="comentar('${video.usuario}')">▢</button>

        <button onclick="compartilhar('${video.usuario}')">➦</button>

        <button onclick="seguir('${video.usuario}')">＋</button>

        <button onclick="salvar('${video.usuario}')">☆</button>
      </div>
    `;

    area.appendChild(post);
  });
}

// CURTIR VÍDEOS
function curtir(usuario) {
  const video = videos.find(v => v.usuario === usuario);

  if (video) {
    video.curtidas++;
    mostrar();
  }
}

// COMENTAR
function comentar(usuario) {
  const mensagem = prompt("Escreva seu comentário:");

  if (mensagem && mensagem.trim()) {
    if (!comentarios[usuario]) {
      comentarios[usuario] = [];
    }

    comentarios[usuario].push(mensagem.trim());

    alert("Comentário adicionado!");
  }
}

// COMPARTILHAR
function compartilhar(usuario) {
  const texto = "Confira este vídeo de " + usuario;

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(texto)
      .then(() => alert("Texto copiado!"))
      .catch(() => alert(texto));
  } else {
    alert(texto);
  }
}

// SEGUIR PERFIS
function seguir(usuario) {
  if (seguindo.includes(usuario)) {
    seguindo = seguindo.filter(u => u !== usuario);

    alert("Você deixou de seguir " + usuario);
  } else {
    seguindo.push(usuario);

    alert("Você está seguindo " + usuario);
  }
}

// MOSTRAR QUEM ESTÁ SENDO SEGUIDO
function mostrarSeguindo() {
  const lista = videos.filter(video =>
    seguindo.includes(video.usuario)
  );

  mostrar(lista);
}

// PESQUISAR VÍDEOS
function pesquisar() {
  const termo = prompt("Digite o nome do vídeo:");

  if (!termo) return;

  const resultado = videos.filter(video =>
    (
      video.titulo +
      video.descricao +
      video.usuario
    ).toLowerCase().includes(termo.toLowerCase())
  );

  mostrar(resultado);

  if (resultado.length === 0) {
    alert("Nenhum vídeo encontrado!");
  }
}

// SALVAR VÍDEOS
function salvar(usuario) {
  if (favoritos.includes(usuario)) {
    favoritos = favoritos.filter(u => u !== usuario);

    alert("Vídeo removido dos favoritos!");
  } else {
    favoritos.push(usuario);

    alert("Vídeo salvo nos favoritos!");
  }
}

// MOSTRAR INÍCIO
function inicio() {
  mostrar();
}

// PERFIL
function perfil() {
  alert(
    "MEU PERFIL TTK\n\n" +
    "Perfis seguindo: " + seguindo.length +
    "\nVídeos publicados: " + (videos.length - 3) +
    "\nVídeos favoritos: " + favoritos.length
  );
}

// ABRIR JANELA DE PUBLICAÇÃO
function publicar() {
  document.getElementById("modal").style.display = "flex";
}

// FECHAR JANELA
function fechar() {
  document.getElementById("modal").style.display = "none";
}

// ADICIONAR NOVO VÍDEO
function adicionar() {
  const titulo = document
    .getElementById("titulo").value.trim();

  const descricao = document
    .getElementById("descricao").value.trim();

  if (!titulo) {
    alert("Digite um título!");
    return;
  }

  videos.unshift({
    usuario: "@meu_perfil",
    titulo: titulo,
    descricao: descricao,
    emoji: "🎬",
    curtidas: 0
  });

  document.getElementById("titulo").value = "";
  document.getElementById("descricao").value = "";

  fechar();
  mostrar();

  alert("Publicação criada com sucesso!");
}

// INICIAR A REDE SOCIAL
mostrar();
