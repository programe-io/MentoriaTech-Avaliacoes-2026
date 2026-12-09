
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Feed da Turma - Annaly</title>

  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css">

  <style>
    * {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      margin: 0;
      background: #fff0f5;
      color: #63334d;
      font-family: Arial, Helvetica, sans-serif;
    }

    header {
      background: #fff;
      border-bottom: 1px solid #f2d5e2;
    }

    header h1 {
      color: #b84c91;
    }

    header nav a {
      color: #b84c91;
      transition: 0.2s;
    }

    header nav a:hover,
    .menu-mobile a:hover {
      color: #e754a6;
      transform: scale(1.12);
    }

    .painel {
      background: #fff;
      border: 1px solid #f2d5e2;
      border-radius: 12px;
      box-shadow: 0 3px 12px rgba(184, 76, 145, 0.07);
    }

    .story {
      width: 66px;
      height: 66px;
      padding: 3px;
      border-radius: 50%;
      background: linear-gradient(45deg, #ffd1dc, #ff8fab, #e754a6, #b84c91);
      flex-shrink: 0;
    }

    .story img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
      border: 2px solid white;
    }

    .foto-post {
      width: 100%;
      aspect-ratio: 1 / 1;
      object-fit: cover;
      display: block;
      background: #ffe0ec;
    }

    .perfil-foto {
      width: 42px;
      height: 42px;
      object-fit: cover;
      border-radius: 50%;
    }

    .foto-perfil-grande {
      width: 58px;
      height: 58px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #f8c4da;
    }

    .botao {
      cursor: pointer;
      border: none;
      background: transparent;
      color: #b84c91;
      transition: transform 0.2s, color 0.2s;
    }

    .botao:hover {
      transform: scale(1.12);
      color: #e754a6;
    }

    .curtido,
    .curtido i {
      color: #ed4956 !important;
    }

    .menu-mobile {
      display: none;
      background: #fff;
      border-top: 1px solid #f2d5e2;
    }

    .menu-mobile a {
      color: #b84c91;
    }

    .menu-desktop {
      color: #63334d;
    }

    .menu-desktop .painel {
      margin-top: 25px;
    }

    .texto-rosa {
      color: #b84c91;
    }

    a {
      text-decoration: none;
    }

    .link-rosa {
      color: #b84c91;
      font-weight: bold;
    }

    .link-rosa:hover {
      color: #e754a6;
    }

    article.painel {
      overflow: hidden;
      transition: box-shadow 0.25s;
    }

    article.painel:hover {
      box-shadow: 0 5px 18px rgba(184, 76, 145, 0.13);
    }

    footer {
      background: #fff;
      color: #a17b8e;
      border-top: 1px solid #f2d5e2;
    }

    input[type="search"] {
      background: #fff0f5;
      border: 1px solid #f2d5e2;
      color: #63334d;
    }

    input::placeholder {
      color: #b995a8;
    }

    .text-purple-600,
    .text-blue-600,
    .text-blue-500 {
      color: #b84c91 !important;
    }

    .text-gray-500 {
      color: #a17b8e !important;
    }

    .text-gray-600 {
      color: #795267 !important;
    }

    .text-gray-400 {
      color: #b995a8 !important;
    }

    @media (max-width: 767px) {
      .menu-desktop {
        display: none;
      }

      .menu-mobile {
        display: flex;
      }

      main {
        padding-bottom: 90px;
      }

      .story {
        width: 62px;
        height: 62px;
      }

      .foto-post {
        aspect-ratio: 1 / 1;
      }
    }

    @media (max-width: 380px) {
      header h1 {
        font-size: 19px;
      }

      .painel {
        border-radius: 8px;
      }

      .story {
        width: 56px;
        height: 56px;
      }

      .foto-perfil-grande {
        width: 50px;
        height: 50px;
      }
    }
  </style>
</head>

<body>

  <!-- CABEÇALHO -->
  <header class="sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

      <h1 class="text-2xl font-bold">Feed da Turma</h1>

      <div class="hidden md:block w-64">
        <input
          type="search"
          placeholder="Pesquisar"
          class="rounded-lg px-4 py-2 w-full outline-none"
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

  <!-- CONTEÚDO -->
  <main id="inicio" class="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-8">

    <section class="md:col-span-2">

      <!-- PERFIL -->
      <div id="perfil" class="painel p-4 mb-6 flex items-center gap-4">

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
          class="foto-perfil-grande"
          alt="Foto de Annaly"
        >

        <div>
          <h2 class="font-bold text-lg">Annaly</h2>
          <p class="text-sm text-gray-500">@annalylinda</p>
          <p class="text-sm text-purple-600">Viva a vida! ✨</p>
        </div>

      </div>

      <!-- STORIES -->
      <div class="painel p-4 mb-6">
        <div class="flex gap-4 overflow-x-auto pb-2">

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10" alt="Foto de Annaly">
            </div>
            <p class="text-xs mt-2">Meu story</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img src="https://blog.fikbella.com.br/wp-content/uploads/2022/07/Modelo-Capa-Artigos-8.jpg" alt="Maquiagem">
            </div>
            <p class="text-xs mt-2">Maquiagem</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOIpac3gOVbpRZ77sugGejO6rsX_vx8ukMp0CKu9JpHp7I6bIuL21mlaI&s=10" alt="O Mentalista">
            </div>
            <p class="text-xs mt-2">Séries</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img src="https://assessoriatecnicamana.com.br/wp-content/uploads/2022/10/O-lugar-da-mulher-na-contemporaneidade-1024x597.jpg" alt="Empreendedorismo">
            </div>
            <p class="text-xs mt-2">Sonhos</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img src="https://blog.fikbella.com.br/wp-content/uploads/2022/07/Modelo-Capa-Artigos-8.jpg" alt="Cuidados pessoais">
            </div>
            <p class="text-xs mt-2">Cuidados</p>
          </div>

          <div class="text-center flex-shrink-0">
            <div class="story">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10" alt="Momentos">
            </div>
            <p class="text-xs mt-2">Momentos</p>
          </div>

        </div>
      </div>

      <!-- PUBLICAÇÕES -->
      <div id="publicacoes" class="space-y-6">

        <!-- PUBLICAÇÃO 1 -->
        <article class="painel">

          <div class="flex items-center justify-between p-3">
            <div class="flex items-center gap-3">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
                class="perfil-foto"
                alt="Annaly"
              >

              <div>
                <h3 class="font-semibold text-sm">annalylinda</h3>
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
              <strong>annalylinda</strong>
              Amo maquiagem e adoro tirar um tempinho para me arrumar e cuidar de mim! 💄💕
            </p>

            <p class="text-sm text-purple-600 mt-1">
              #Maquiagem #Beleza #Momentos
            </p>

            <p class="text-xs text-gray-400 mt-2">HÁ 2 HORAS</p>
          </div>
        </article>

        <!-- PUBLICAÇÃO 2 -->
        <article class="painel">

          <div class="flex items-center justify-between p-3">
            <div class="flex items-center gap-3">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
                class="perfil-foto"
                alt="Annaly"
              >

              <div>
                <h3 class="font-semibold text-sm">annalylinda</h3>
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
              <strong>annalylinda</strong>
              Uma das minhas séries favoritas é O Mentalista! Gosto muito de assistir e acompanhar as histórias. 🎬
            </p>

            <p class="text-sm text-purple-600 mt-1">
              #OMentalista #Séries #MeuEstilo
            </p>

            <p class="text-xs text-gray-400 mt-2">HÁ 5 HORAS</p>
          </div>
        </article>

        <!-- PUBLICAÇÃO 3 -->
        <article class="painel">

          <div class="flex items-center justify-between p-3">
            <div class="flex items-center gap-3">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPTTPZxelGorOFYGVy9TbaMpAdVCJ7zDpOEG_Z8VIwdejBzvYtOCkGKw&s=10"
                class="perfil-foto"
                alt="Annaly"
              >

              <div>
                <h3 class="font-semibold text-sm">annalylinda</h3>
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
              <strong>annalylinda</strong>
              Meu sonho é ser empresária e conquistar meus objetivos. Sei que com dedicação e esforço posso chegar onde quero. Eu consigo! ✨💗
            </p>

            <p class="text-sm text-purple-600 mt-1">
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
            alt="Foto de Annaly"
          >

          <div>
            <h3 class="font-semibold text-sm">annalylinda</h3>
            <p class="text-sm text-gray-500">Annaly</p>
          </div>
        </div>

        <a href="#perfil" class="link-rosa text-xs">Perfil</a>
      </div>

      <!-- SUGESTÕES -->
      <div class="mb-6">

        <div class="flex justify-between mb-4">
          <h3 class="text-sm font-semibold text-gray-500">
            Sugestões para você
          </h3>
          <a href="#inicio" class="link-rosa text-xs">Ver tudo</a>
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

            <a href="#inicio" class="link-rosa text-xs">Seguir</a>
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

            <a href="#inicio" class="link-rosa text-xs">Seguir</a>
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

            <a href="#inicio" class="link-rosa text-xs">Seguir</a>
          </div>

        </div>
      </div>

      <!-- SOBRE MIM -->
      <div class="painel p-4">
        <h3 class="font-semibold text-sm mb-3">Sobre mim 💗</h3>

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
          Eu consigo! 💗
        </p>
      </div>

    </aside>

  </main>

  <!-- RODAPÉ -->
  <footer class="text-center text-xs py-8 mt-8">
    <p>Feed da Turma © 2026</p>
    <p class="mt-1">Annaly | CETI Nossa Senhora de Fátima</p>
    <p>Mentoria Tech I | Professor Victor Soares</p>
  </footer>

  <!-- MENU MOBILE -->
  <nav class="menu-mobile fixed bottom-0 left-0 w-full justify-around py-3 text-2xl z-50">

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
