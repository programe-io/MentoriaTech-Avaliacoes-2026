
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Feed da Turma - Lorena Mel</title>

  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>

  <!-- Ícones -->
  <link rel="stylesheet" href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css">

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      background: #fafafa;
      color: #262626;
      font-family: Arial, Helvetica, sans-serif;
    }

    .painel {
      background: white;
      border: 1px solid #dbdbdb;
      border-radius: 12px;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 8px;
      transition: background 0.2s;
    }

    .nav-link:hover {
      background: #f2f2f2;
    }

    .foto-post {
      width: 100%;
      aspect-ratio: 1 / 1;
      object-fit: cover;
      display: block;
      background: #eee;
    }

    .story {
      width: 66px;
      height: 66px;
      padding: 3px;
      border-radius: 50%;
      background: linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf);
      flex-shrink: 0;
    }

    .story img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
      border: 2px solid white;
    }

    .perfil-foto {
      width: 42px;
      height: 42px;
      object-fit: cover;
      border-radius: 50%;
    }

    .botao {
      cursor: pointer;
      border: none;
      background: transparent;
      transition: transform 0.2s;
    }

    .botao:hover {
      transform: scale(1.1);
    }

    .curtido {
      color: #ed4956;
    }

    .menu-mobile {
      display: none;
    }

    .foto-perfil-grande {
      width: 55px;
      height: 55px;
      border-radius: 50%;
      object-fit: cover;
    }

    @media (max-width: 767px) {
      .menu-desktop {
        display: none;
      }

      .menu-mobile {
        display: flex;
      }

      main {
        padding-bottom: 85px;
      }
    }
  </style>
</head>

<body>

  <!-- CABEÇALHO -->
  <header class="bg-white border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

      <h1 class="text-2xl font-bold">Feed da Turma</h1>

      <div class="hidden md:block w-64">
        <input
          type="search"
          placeholder="Pesquisar"
          class="bg-gray-100 rounded-lg px-4 py-2 w-full outline-none"
        >
      </div>

      <nav class="flex items-center gap-5 text-2xl">
        <a href="#inicio" aria-label="Início">
          <i class="bx bx-home-alt"></i>
        </a>

        <a href="#publicacoes" aria-label="Publicações">
          <i class="bx bx-compass"></i>
        </a>

        <a href="#perfil" aria-label="Perfil">
          <i class="bx bx-user-circle"></i>
        </a>
      </nav>

    </div>
  </header>

  <!-- CONTEÚDO PRINCIPAL -->
  <main id="inicio" class="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-8">

    <!-- FEED -->
    <section class="md:col-span-2">

      <!-- PERFIL VISÍVEL TAMBÉM NO CELULAR -->
      <div id="perfil" class="painel p-4 mb-6 flex items-center gap-4">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
          class="foto-perfil-grande"
          alt="Foto de Lorena Mel"
        >

        <div>
          <h2 class="font-bold">Lorena Mel</h2>
          <p class="text-sm text-gray-500">@lorenamel</p>
          <p class="text-sm text-purple-600">Viva a vida! ✨</p>
        </div>
      </div>

      <!-- STORIES -->
      <div class="painel p-4 mb-6">
        <div class="flex gap-4 overflow-x-auto pb-2">

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
                alt="Foto de Lorena"
              >
            </div>
            <p class="text-xs mt-2">Seu story</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img
                src="https://blog.fikbella.com.br/wp-content/uploads/2022/07/Modelo-Capa-Artigos-8.jpg"
                alt="Maquiagem"
              >
            </div>
            <p class="text-xs mt-2">Maquiagem</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOIpac3gOVbpRZ77sugGejO6rsX_vx8ukMp0CKu9JpHp7I6bIuL21mlaI&s=10"
                alt="O Mentalista"
              >
            </div>
            <p class="text-xs mt-2">Séries</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img
                src="https://assessoriatecnicamana.com.br/wp-content/uploads/2022/10/O-lugar-da-mulher-na-contemporaneidade-1024x597.jpg"
                alt="Empreendedorismo"
              >
            </div>
            <p class="text-xs mt-2">Sonhos</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img
                src="https://blog.fikbella.com.br/wp-content/uploads/2022/07/Modelo-Capa-Artigos-8.jpg"
                alt="Cuidados pessoais"
              >
            </div>
            <p class="text-xs mt-2">Cuidados</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
                alt="Momentos"
              >
            </div>
            <p class="text-xs mt-2">Momentos</p>
          </div>

        </div>
      </div>

      <!-- PUBLICAÇÕES -->
      <div id="publicacoes" class="space-y-6">

        <!-- PUBLICAÇÃO 1 -->
        <article class="painel overflow-hidden">

          <div class="flex items-center justify-between p-3">
            <div class="flex items-center gap-3">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
                class="perfil-foto"
                alt="Lorena Mel"
              >

              <div>
                <h3 class="font-semibold text-sm">lorenamel</h3>
                <p class="text-xs text-gray-500">Meu momento favorito</p>
              </div>
            </div>

            <button type="button" class="botao text-2xl" aria-label="Mais opções">
              <i class="bx bx-dots-horizontal-rounded"></i>
            </button>
          </div>

          <img
            src="https://blog.fikbella.com.br/wp-content/uploads/2022/07/Modelo-Capa-Artigos-8.jpg"
            class="foto-post"
            alt="Imagem sobre maquiagem"
          >

          <div class="p-3">

            <div class="flex gap-4 text-2xl mb-2">
              <button type="button" class="botao curtir" aria-label="Curtir">
                <i class="bx bx-heart"></i>
              </button>

              <button type="button" class="botao" aria-label="Comentar">
                <i class="bx bx-message-rounded"></i>
              </button>

              <button type="button" class="botao" aria-label="Compartilhar">
                <i class="bx bx-send"></i>
              </button>

              <button type="button" class="botao ml-auto" aria-label="Salvar">
                <i class="bx bx-bookmark"></i>
              </button>
            </div>

            <p class="font-semibold text-sm">
              <span class="contador">12</span> curtidas
            </p>

            <p class="text-sm mt-2">
              <strong>lorenamel</strong>
              Amo maquiagem e adoro tirar um tempinho para me arrumar e cuidar de mim! 💄💕
            </p>

            <p class="text-sm text-blue-600 mt-1">
              #Maquiagem #Beleza #Momentos
            </p>

            <p class="text-xs text-gray-400 mt-2">HÁ 2 HORAS</p>
          </div>
        </article>

        <!-- PUBLICAÇÃO 2 -->
        <article class="painel overflow-hidden">

          <div class="flex items-center justify-between p-3">
            <div class="flex items-center gap-3">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
                class="perfil-foto"
                alt="Lorena Mel"
              >

              <div>
                <h3 class="font-semibold text-sm">lorenamel</h3>
                <p class="text-xs text-gray-500">Uma das minhas favoritas</p>
              </div>
            </div>

            <button type="button" class="botao text-2xl" aria-label="Mais opções">
              <i class="bx bx-dots-horizontal-rounded"></i>
            </button>
          </div>

          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOIpac3gOVbpRZ77sugGejO6rsX_vx8ukMp0CKu9JpHp7I6bIuL21mlaI&s=10"
            class="foto-post"
            alt="Imagem relacionada à série O Mentalista"
          >

          <div class="p-3">

            <div class="flex gap-4 text-2xl mb-2">
              <button type="button" class="botao curtir" aria-label="Curtir">
                <i class="bx bx-heart"></i>
              </button>

              <button type="button" class="botao" aria-label="Comentar">
                <i class="bx bx-message-rounded"></i>
              </button>

              <button type="button" class="botao" aria-label="Compartilhar">
                <i class="bx bx-send"></i>
              </button>

              <button type="button" class="botao ml-auto" aria-label="Salvar">
                <i class="bx bx-bookmark"></i>
              </button>
            </div>

            <p class="font-semibold text-sm">
              <span class="contador">8</span> curtidas
            </p>

            <p class="text-sm mt-2">
              <strong>lorenamel</strong>
              Uma das minhas séries favoritas é O Mentalista! Gosto muito de assistir e acompanhar as histórias. 🎬
            </p>

            <p class="text-sm text-blue-600 mt-1">
              #OMentalista #Séries #MeuEstilo
            </p>

            <p class="text-xs text-gray-400 mt-2">HÁ 5 HORAS</p>
          </div>
        </article>

        <!-- PUBLICAÇÃO 3 -->
        <article class="painel overflow-hidden">

          <div class="flex items-center justify-between p-3">
            <div class="flex items-center gap-3">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
                class="perfil-foto"
                alt="Lorena Mel"
              >

              <div>
                <h3 class="font-semibold text-sm">lorenamel</h3>
                <p class="text-xs text-gray-500">Meu maior sonho</p>
              </div>
            </div>

            <button type="button" class="botao text-2xl" aria-label="Mais opções">
              <i class="bx bx-dots-horizontal-rounded"></i>
            </button>
          </div>

          <img
            src="https://assessoriatecnicamana.com.br/wp-content/uploads/2022/10/O-lugar-da-mulher-na-contemporaneidade-1024x597.jpg"
            class="foto-post"
            alt="Imagem sobre empreendedorismo"
          >

          <div class="p-3">

            <div class="flex gap-4 text-2xl mb-2">
              <button type="button" class="botao curtir" aria-label="Curtir">
                <i class="bx bx-heart"></i>
              </button>

              <button type="button" class="botao" aria-label="Comentar">
                <i class="bx bx-message-rounded"></i>
              </button>

              <button type="button" class="botao" aria-label="Compartilhar">
                <i class="bx bx-send"></i>
              </button>

              <button type="button" class="botao ml-auto" aria-label="Salvar">
                <i class="bx bx-bookmark"></i>
              </button>
            </div>

            <p class="font-semibold text-sm">
              <span class="contador">5</span> curtidas
            </p>

            <p class="text-sm mt-2">
              <strong>lorenamel</strong>
              Meu sonho é ser empresária e conquistar meus objetivos. Sei que com dedicação e esforço posso chegar onde quero. Eu consigo! ✨💜
            </p>

            <p class="text-sm text-blue-600 mt-1">
              #Sonhos #Empreendedorismo #EuConsigo
            </p>

            <p class="text-xs text-gray-400 mt-2">HÁ 1 DIA</p>
          </div>
        </article>

      </div>
    </section>

    <!-- MENU LATERAL -->
    <aside class="menu-desktop">

      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center gap-3">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
            class="w-14 h-14 rounded-full object-cover"
            alt="Foto de perfil de Lorena"
          >

          <div>
            <h3 class="font-semibold text-sm">lorenamel</h3>
            <p class="text-sm text-gray-500">Lorena Mel</p>
          </div>
        </div>

        <a href="#inicio" class="text-blue-500 text-xs font-semibold">
          Perfil
        </a>
      </div>

      <!-- SUGESTÕES -->
      <div class="mb-6">

        <div class="flex justify-between mb-4">
          <h3 class="text-sm font-semibold text-gray-500">
            Sugestões para você
          </h3>
          <a href="#inicio" class="text-xs font-semibold">Ver tudo</a>
        </div>

        <div class="space-y-4">

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-pink-200 flex items-center justify-center">
                <i class="bx bx-user text-xl"></i>
              </div>

              <div>
                <p class="text-sm font-semibold">bia.desenha</p>
                <p class="text-xs text-gray-500">Sugestão para você</p>
              </div>
            </div>

            <a href="#inicio" class="text-blue-500 text-xs font-semibold">Seguir</a>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-purple-200 flex items-center justify-center">
                <i class="bx bx-user text-xl"></i>
              </div>

              <div>
                <p class="text-sm font-semibold">caio.dev</p>
                <p class="text-xs text-gray-500">Sugestão para você</p>
              </div>
            </div>

            <a href="#inicio" class="text-blue-500 text-xs font-semibold">Seguir</a>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-yellow-200 flex items-center justify-center">
                <i class="bx bx-user text-xl"></i>
              </div>

              <div>
                <p class="text-sm font-semibold">duda.cria</p>
                <p class="text-xs text-gray-500">Sugestão para você</p>
              </div>
            </div>

            <a href="#inicio" class="text-blue-500 text-xs font-semibold">Seguir</a>
          </div>

        </div>
      </div>

      <!-- SOBRE MIM -->
      <div class="painel p-4">
        <h3 class="font-semibold text-sm mb-3">Sobre mim 💜</h3>

        <p class="text-sm text-gray-600 mb-2">
          Viva a vida! ✨
        </p>

        <p class="text-sm text-gray-600 mb-2">
          Sou gente boa, gosto de me arrumar, de maquiagem e de me divertir.
        </p>

        <p class="text-sm text-gray-600 mb-2">
          Meu sonho é ser empresária.
        </p>

        <p class="text-sm font-semibold text-purple-600">
          Eu consigo! 💜
        </p>
      </div>

    </aside>

  </main>

  <!-- RODAPÉ -->
  <footer class="text-center text-xs text-gray-400 py-8 border-t border-gray-200 mt-8">
    <p>Feed da Turma © 2026</p>
    <p class="mt-1">Lorena Mel | CETI Nossa Senhora de Fátima</p>
    <p>Mentoria Tech I | Professor Victor Soares</p>
  </footer>

  <!-- MENU PARA CELULAR -->
  <nav class="menu-mobile fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 justify-around py-3 text-2xl z-50">

    <a href="#inicio" aria-label="Início">
      <i class="bx bx-home-alt"></i>
    </a>

    <a href="#publicacoes" aria-label="Publicações">
      <i class="bx bx-compass"></i>
    </a>

    <a href="#perfil" aria-label="Perfil">
      <i class="bx bx-user-circle"></i>
    </a>

  </nav>

  <!-- JAVASCRIPT -->
  <script>
    document.addEventListener("DOMContentLoaded", function () {

      const botoesCurtir = document.querySelectorAll(".curtir");

      botoesCurtir.forEach(function (botao) {

        botao.addEventListener("click", function () {

          const artigo = botao.closest("article");

          if (!artigo) return;

          const contador = artigo.querySelector(".contador");
          const icone = botao.querySelector("i");

          if (!contador || !icone) return;

          let quantidade = Number(contador.textContent);

          if (botao.classList.contains("curtido")) {

            botao.classList.remove("curtido");
            icone.classList.remove("bxs-heart");
            icone.classList.add("bx-heart");

            quantidade--;

          } else {

            botao.classList.add("curtido");
            icone.classList.remove("bx-heart");
            icone.classList.add("bxs-heart");

            quantidade++;

          }

          contador.textContent = quantidade;

        });

      });

    });
  </script>

</body>
</html>
