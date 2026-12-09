<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Instagram Clone</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>

<body class="bg-gray-50 text-gray-900">

<div class="flex min-h-screen">

  <!-- MENU LATERAL -->
  <aside class="hidden md:flex flex-col w-64 border-r bg-white p-6 fixed h-full">
    <h1 class="text-3xl font-bold italic mb-10">Instagram</h1>

    <nav class="space-y-7 text-lg">
      <a href="#" class="flex gap-4"><i class="fa-solid fa-house"></i> Página inicial</a>
      <a href="#" class="flex gap-4"><i class="fa-solid fa-magnifying-glass"></i> Pesquisa</a>
      <a href="#" class="flex gap-4"><i class="fa-regular fa-compass"></i> Explorar</a>
      <a href="#" class="flex gap-4"><i class="fa-solid fa-clapperboard"></i> Reels</a>
      <a href="#" class="flex gap-4"><i class="fa-regular fa-paper-plane"></i> Mensagens</a>
      <a href="#" class="flex gap-4"><i class="fa-regular fa-heart"></i> Notificações</a>
      <a href="#" class="flex gap-4"><i class="fa-solid fa-plus"></i> Criar</a>
      <a href="#" class="flex gap-4"><i class="fa-regular fa-user"></i> Perfil</a>
    </nav>
  </aside>

  <!-- CONTEÚDO -->
  <main class="w-full md:ml-64 flex justify-center gap-10 p-4">

    <section class="w-full max-w-xl">

      <!-- STORIES -->
      <div class="flex gap-5 overflow-x-auto bg-white p-5 rounded-xl border mb-6">

        <div class="text-center min-w-16">
          <div class="w-16 h-16 rounded-full border-2 border-pink-500 p-1">
            <img src="https://i.pravatar.cc/100?img=1" class="rounded-full w-full h-full">
          </div>
          <p class="text-xs mt-2">Seu story</p>
        </div>

        <div class="text-center min-w-16">
          <div class="w-16 h-16 rounded-full border-2 border-pink-500 p-1">
            <img src="https://i.pravatar.cc/100?img=5" class="rounded-full w-full h-full">
          </div>
          <p class="text-xs mt-2">mariana</p>
        </div>

        <div class="text-center min-w-16">
          <div class="w-16 h-16 rounded-full border-2 border-pink-500 p-1">
            <img src="https://i.pravatar.cc/100?img=9" class="rounded-full w-full h-full">
          </div>
          <p class="text-xs mt-2">beatriz</p>
        </div>

        <div class="text-center min-w-16">
          <div class="w-16 h-16 rounded-full border-2 border-pink-500 p-1">
            <img src="https://i.pravatar.cc/100?img=12" class="rounded-full w-full h-full">
          </div>
          <p class="text-xs mt-2">gabriela</p>
        </div>

      </div>

      <!-- PUBLICAÇÃO -->
      <article class="bg-white border rounded-xl mb-6">

        <div class="flex items-center justify-between p-4">
          <div class="flex items-center gap-3">
            <img src="https://i.pravatar.cc/100?img=5"
              class="w-10 h-10 rounded-full">
            <div>
              <p class="font-semibold text-sm">mariana.silva</p>
              <p class="text-xs text-gray-500">São Paulo, Brasil</p>
            </div>
          </div>
          <i class="fa-solid fa-ellipsis"></i>
        </div>

        <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800"
          class="w-full object-cover max-h-[600px]">

        <div class="p-4">

          <div class="flex gap-5 text-2xl mb-3">
            <button onclick="curtir(this)">
              <i class="fa-regular fa-heart"></i>
            </button>
            <button><i class="fa-regular fa-comment"></i></button>
            <button><i class="fa-regular fa-paper-plane"></i></button>
            <span class="ml-auto">
              <i class="fa-regular fa-bookmark"></i>
            </span>
          </div>

          <p class="font-semibold text-sm" id="likes">1.248 curtidas</p>

          <p class="text-sm mt-2">
            <strong>mariana.silva</strong>
            Flores deixam tudo mais bonito. 🌷
          </p>

          <p class="text-xs text-gray-400 mt-2">Ver todos os 32 comentários</p>

          <div class="flex mt-3 border-t pt-3">
            <input
              type="text"
              placeholder="Adicione um comentário..."
              class="w-full outline-none text-sm"
              id="comentario">
            <button onclick="comentar()" class="text-blue-500 font-semibold text-sm">
              Publicar
            </button>
          </div>

          <div id="comentarios" class="text-sm mt-2"></div>

        </div>
      </article>

      <!-- SEGUNDA PUBLICAÇÃO -->
      <article class="bg-white border rounded-xl mb-6">

        <div class="flex items-center gap-3 p-4">
          <img src="https://i.pravatar.cc/100?img=9"
            class="w-10 h-10 rounded-full">
          <strong class="text-sm">beatriz.lima</strong>
        </div>

        <img
          src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800"
          class="w-full object-cover max-h-[600px]">

        <div class="p-4">
          <div class="flex gap-5 text-2xl mb-3">
            <button onclick="curtir(this)">
              <i class="fa-regular fa-heart"></i>
            </button>
            <i class="fa-regular fa-comment"></i>
            <i class="fa-regular fa-paper-plane"></i>
            <i class="fa-regular fa-bookmark ml-auto"></i>
          </div>

          <p class="font-semibold text-sm">856 curtidas</p>
          <p class="text-sm mt-2">
            <strong>beatriz.lima</strong> Um dia de cada vez. ☀️
          </p>
        </div>
      </article>

    </section>

    <!-- SUGESTÕES -->
    <aside class="hidden lg:block w-72 pt-8">

      <div class="flex items-center gap-3 mb-7">
        <img src="https://i.pravatar.cc/100?img=1"
          class="w-12 h-12 rounded-full">
        <div>
          <p class="font-semibold text-sm">seu_perfil</p>
          <p class="text-gray-400 text-sm">Seu nome</p>
        </div>
        <button class="text-blue-500 text-xs ml-auto">Mudar</button>
      </div>

      <div class="flex justify-between mb-5">
        <p class="text-sm font-semibold text-gray-500">Sugestões para você</p>
        <a href="#" class="text-xs font-semibold">Ver tudo</a>
      </div>

      <div id="sugestoes" class="space-y-5"></div>

      <p class="text-xs text-gray-400 mt-10">
        Sobre · Ajuda · Imprensa · API · Privacidade
        <br><br>© 2026 INSTAGRAM CLONE
      </p>

    </aside>

  </main>
</div>

<script>
  function curtir(botao) {
    const icone = botao.querySelector("i");
    const curtido = icone.classList.contains("fa-solid");

    icone.classList.toggle("fa-solid", !curtido);
    icone.classList.toggle("fa-regular", curtido);
    icone.classList.toggle("text-red-500", !curtido);

    const likes = document.getElementById("likes");

    if (likes) {
      likes.textContent = curtido
        ? "1.248 curtidas"
        : "1.249 curtidas";
    }
  }

  function comentar() {
    const campo = document.getElementById("comentario");
    const lista = document.getElementById("comentarios");

    if (campo.value.trim() !== "") {
      const novo = document.createElement("p");
      novo.textContent = campo.value;
      lista.appendChild(novo);
      campo.value = "";
    }
  }

  const pessoas = [
    ["ana.costa", 10],
    ["julia.santos", 20],
    ["pedro.lima", 30]
  ];

  const sugestoes = document.getElementById("sugestoes");

  pessoas.forEach(pessoa => {
    sugestoes.innerHTML += `
      <div class="flex items-center gap-3">
        <img src="https://i.pravatar.cc/100?img=${pessoa[1]}"
          class="w-9 h-9 rounded-full">
        <p class="font-semibold text-sm">${pessoa[0]}</p>
        <button class="text-blue-500 text-xs ml-auto">Seguir</button>
      </div>
    `;
  });
</script>

</body>
</html>