
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Instagram Clone - Kaio César</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-gray-50 text-gray-900">

  <div class="flex min-h-screen">

    <!-- Menu lateral -->
    <aside class="hidden md:flex flex-col w-64 border-r bg-white p-6">
      <h1 class="text-3xl font-bold mb-10 italic">
        Instagram
      </h1>

      <nav class="space-y-7 font-medium">
        <a href="#" class="block hover:text-pink-500">🏠 Início</a>
        <a href="#" class="block hover:text-pink-500">🔍 Pesquisa</a>
        <a href="#" class="block hover:text-pink-500">🧭 Explorar</a>
        <a href="#" class="block hover:text-pink-500">🎬 Reels</a>
        <a href="#" class="block hover:text-pink-500">💬 Mensagens</a>
        <a href="#" class="block hover:text-pink-500">❤️ Notificações</a>
        <a href="#" class="block hover:text-pink-500">➕ Criar publicação</a>
        <a href="#" class="block hover:text-pink-500">👤 Perfil</a>
      </nav>

      <div class="mt-auto text-sm text-gray-500">
        Desenvolvido por:<br>
        <strong>Kaio César Carvalho Da Silva</strong>
      </div>
    </aside>

    <!-- Feed -->
    <main class="flex-1 max-w-2xl mx-auto p-4">

      <header class="md:hidden flex justify-between mb-6">
        <h1 class="text-2xl font-bold italic">Instagram</h1>
        <span>❤️ 💬</span>
      </header>

      <!-- Stories -->
      <section class="flex gap-5 overflow-x-auto bg-white p-4 rounded-xl shadow-sm mb-6">

        <div class="text-center min-w-16">
          <div class="w-16 h-16 rounded-full p-1 bg-gradient-to-tr from-yellow-400 to-pink-600">
            <img src="https://i.pravatar.cc/100?img=12"
              class="rounded-full border-2 border-white">
          </div>
          <p class="text-xs mt-2">Seu story</p>
        </div>

        <div class="text-center min-w-16">
          <img src="https://i.pravatar.cc/100?img=11"
            class="w-16 h-16 rounded-full border-2 border-pink-500 p-1">
          <p class="text-xs mt-2">Mariana</p>
        </div>

        <div class="text-center min-w-16">
          <img src="https://i.pravatar.cc/100?img=13"
            class="w-16 h-16 rounded-full border-2 border-pink-500 p-1">
          <p class="text-xs mt-2">Pedro</p>
        </div>

        <div class="text-center min-w-16">
          <img src="https://i.pravatar.cc/100?img=14"
            class="w-16 h-16 rounded-full border-2 border-pink-500 p-1">
          <p class="text-xs mt-2">Amanda</p>
        </div>

      </section>

      <!-- Publicação -->
      <article class="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">

        <div class="flex items-center gap-3 p-4">
          <img src="https://i.pravatar.cc/100?img=12"
            class="w-10 h-10 rounded-full">
          <div>
            <h3 class="font-semibold">kaio.carvalho</h3>
            <p class="text-xs text-gray-500">Brasil</p>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900"
          class="w-full object-cover max-h-[550px]"
          alt="Paisagem">

        <div class="p-4">

          <div class="flex gap-5 text-2xl">
            <button onclick="curtir(this)">🤍</button>
            <button onclick="comentar()">💬</button>
            <button>📤</button>
          </div>

          <p class="font-semibold mt-3">
            <span class="curtidas">128</span> curtidas
          </p>

          <p class="mt-2">
            <strong>kaio.carvalho</strong>
            Aproveitando os melhores momentos da vida! 🌎✨
          </p>

          <p class="text-gray-400 text-xs mt-3">
            HÁ 2 HORAS
          </p>

          <div class="flex border-t mt-3 pt-3">
            <input
              type="text"
              placeholder="Adicione um comentário..."
              class="flex-1 outline-none text-sm"
            >
            <button class="text-blue-500 font-semibold">
              Publicar
            </button>
          </div>

        </div>
      </article>

      <!-- Segunda publicação -->
      <article class="bg-white rounded-xl shadow-sm overflow-hidden mb-6">

        <div class="flex items-center gap-3 p-4">
          <img src="https://i.pravatar.cc/100?img=14"
            class="w-10 h-10 rounded-full">
          <strong>amanda.oficial</strong>
        </div>

        <img
          src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900"
          class="w-full object-cover max-h-[550px]"
          alt="Natureza">

        <div class="p-4">
          <div class="flex gap-4 text-2xl">
            <button onclick="curtir(this)">🤍</button>
            <button>💬</button>
            <button>📤</button>
          </div>

          <p class="font-semibold mt-3">245 curtidas</p>
          <p class="mt-2">
            <strong>amanda.oficial</strong>
            Que lugar incrível! ❤️
          </p>
        </div>

      </article>

      <footer class="text-center text-xs text-gray-400 py-6">
        Instagram Clone | Projeto acadêmico<br>
        Aluno: Kaio César Carvalho Da Silva
      </footer>

    </main>

  </div>

  <script>
    function curtir(botao) {
      if (botao.innerText === "🤍") {
        botao.innerText = "❤️";
      } else {
        botao.innerText = "🤍";
      }
    }

    function comentar() {
      alert("Área de comentários!");
    }
  </script>

</body>
</html>
