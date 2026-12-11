
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Clone do Instagram - Letícia</title>
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css">

<style>
body {
  background: #f7f5fb;
  color: #1e293b;
  font-family: Arial, sans-serif;
}
.painel {
  background: white;
  border: 1px solid #e4deef;
  border-radius: 16px;
}
.nav-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px;
  font-size: 12px;
}
.nav-link i {
  font-size: 22px;
}
.avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: linear-gradient(135deg,#8b5cf6,#ec4899);
  color: white;
  display: grid;
  place-items: center;
  font-weight: bold;
}
.imagem {
  aspect-ratio: 1 / 1;
  display: grid;
  place-items: center;
  font-size: 100px;
  color: white;
}
</style>
</head>

<body>

<header class="sticky top-0 z-20 border-b bg-white">
  <div class="mx-auto flex max-w-5xl items-center justify-between p-4">
    <h1 class="text-2xl font-bold text-violet-900">Feed da Letícia</h1>
    <nav class="hidden gap-4 md:flex">
      <a href="#inicio">Início</a>
      <a href="#stories">Stories</a>
      <a href="#publicacoes">Publicações</a>
      <a href="#perfil">Perfil</a>
    </nav>
  </div>
</header>

<main class="mx-auto flex max-w-4xl gap-6 px-4 py-6">

<div class="mx-auto w-full max-w-xl">

<!-- STORIES -->
<section id="stories" class="painel mb-5 p-4">
  <h2 class="mb-4 font-bold">Stories</h2>

  <div class="flex gap-4 overflow-x-auto text-center">
    <div class="shrink-0">
      <div class="avatar mx-auto">L</div>
      <p class="text-xs">Seu story</p>
    </div>

    <div class="shrink-0">
      <div class="avatar mx-auto">B</div>
      <p class="text-xs">Bia</p>
    </div>

    <div class="shrink-0">
      <div class="avatar mx-auto">C</div>
      <p class="text-xs">Caio</p>
    </div>

    <div class="shrink-0">
      <div class="avatar mx-auto">D</div>
      <p class="text-xs">Duda</p>
    </div>

    <div class="shrink-0">
      <div class="avatar mx-auto">E</div>
      <p class="text-xs">Enzo</p>
    </div>

    <div class="shrink-0">
      <div class="avatar mx-auto">R</div>
      <p class="text-xs">Ravi</p>
    </div>
  </div>
</section>

<!-- PUBLICAÇÕES -->
<section id="publicacoes">

<!-- PUBLICAÇÃO 1 -->
<article class="painel mb-5 overflow-hidden">

  <div class="flex items-center gap-3 p-4">
    <div class="avatar">L</div>
    <div>
      <strong>@leticia</strong>
      <p class="text-xs text-gray-500">Piauí, Brasil</p>
    </div>
  </div>

  <div class="imagem" style="background:linear-gradient(135deg,#30206d,#d9468d)">
    🎧
  </div>

  <div class="p-4">
    <div class="mb-3 flex gap-4 text-2xl">
      <button aria-label="Curtir"><i class="bx bx-heart"></i></button>
      <button aria-label="Comentar"><i class="bx bx-message-rounded"></i></button>
      <button aria-label="Compartilhar"><i class="bx bx-send"></i></button>
      <button class="ml-auto" aria-label="Salvar"><i class="bx bx-bookmark"></i></button>
    </div>

    <p class="text-sm font-bold">24 curtidas</p>
    <p class="mt-2 text-sm">
      <strong>@leticia</strong>
      Gosto de ouvir música em vários momentos do meu dia.
      Ela me ajuda a relaxar e me identificar com diferentes letras. 🎧
    </p>
    <p class="mt-2 text-xs text-gray-500">HÁ 2 HORAS</p>
  </div>
</article>

<!-- PUBLICAÇÃO 2 -->
<article class="painel mb-5 overflow-hidden">

  <div class="flex items-center gap-3 p-4">
    <div class="avatar">L</div>
    <div>
      <strong>@leticia</strong>
      <p class="text-xs text-gray-500">Piauí, Brasil</p>
    </div>
  </div>

  <div class="imagem" style="background:linear-gradient(135deg,#1e2a55,#c45b72,#f3bd75)">
    🎬
  </div>

  <div class="p-4">
    <div class="mb-3 flex gap-4 text-2xl">
      <button aria-label="Curtir"><i class="bx bx-heart"></i></button>
      <button aria-label="Comentar"><i class="bx bx-message-rounded"></i></button>
      <button aria-label="Compartilhar"><i class="bx bx-send"></i></button>
      <button class="ml-auto" aria-label="Salvar"><i class="bx bx-bookmark"></i></button>
    </div>

    <p class="text-sm font-bold">18 curtidas</p>
    <p class="mt-2 text-sm">
      <strong>@leticia</strong>
      Um dos meus filmes favoritos é La La Land.
      Amo a história, a música e a mensagem sobre acreditar nos próprios sonhos. 🎬
    </p>
    <p class="mt-2 text-xs text-gray-500">ONTEM</p>
  </div>
</article>

<!-- PUBLICAÇÃO 3 -->
<article class="painel mb-5 overflow-hidden">

  <div class="flex items-center gap-3 p-4">
    <div class="avatar">L</div>
    <div>
      <strong>@leticia</strong>
      <p class="text-xs text-gray-500">Piauí, Brasil</p>
    </div>
  </div>

  <div class="imagem" style="background:linear-gradient(135deg,#49347c,#f0a35e)">
    ✨
  </div>

  <div class="p-4">
    <div class="mb-3 flex gap-4 text-2xl">
      <button aria-label="Curtir"><i class="bx bx-heart"></i></button>
      <button aria-label="Comentar"><i class="bx bx-message-rounded"></i></button>
      <button aria-label="Compartilhar"><i class="bx bx-send"></i></button>
      <button class="ml-auto" aria-label="Salvar"><i class="bx bx-bookmark"></i></button>
    </div>

    <p class="text-sm font-bold">31 curtidas</p>
    <p class="mt-2 text-sm">
      <strong>@leticia</strong>
      Meu sonho é ser bem-sucedida e construir um futuro feliz.
      Sei que o primeiro passo é terminar os estudos com dedicação. ✨
    </p>
    <p class="mt-2 text-xs text-gray-500">HÁ 2 DIAS</p>
  </div>
</article>

</section>
</div>

<!-- PERFIL LATERAL -->
<aside class="hidden w-64 md:block">
  <div class="painel sticky top-24 p-4">
    <div class="flex items-center gap-3">
      <div class="avatar">L</div>
      <div>
        <strong>@leticia</strong>
        <p class="text-xs text-gray-500">Meu perfil</p>
      </div>
    </div>

    <hr class="my-4">

    <h2 class="mb-3 font-bold">Sugestões</h2>

    <div class="mb-3 flex items-center justify-between">
      <span class="text-sm">@bia.desenha</span>
      <button class="text-sm font-bold text-violet-700">Seguir</button>
    </div>

    <div class="flex items-center justify-between">
      <span class="text-sm">@caio.dev</span>
      <button class="text-sm font-bold text-violet-700">Seguir</button>
    </div>
  </div>
</aside>

</main>

<!-- PERFIL -->
<section id="perfil" class="painel mx-auto mb-8 max-w-4xl p-5">
  <div class="flex items-center gap-4">
    <div class="avatar">L</div>
    <div>
      <h2 class="font-bold">Letícia</h2>
      <p class="text-sm text-violet-700">@leticia</p>
      <p class="text-sm">
        Sou tranquila, espontânea e divertida.
        Gosto de música, culinária e arte.
      </p>
    </div>
  </div>
</section>

<footer class="bg-violet-950 p-5 text-center text-white">
  Feed da Letícia © Todos os direitos reservados.
</footer>

<nav class="fixed bottom-0 flex w-full justify-around border-t bg-white p-2 md:hidden">
  <a class="nav-link" href="#inicio"><i class="bx bx-home-alt"></i>Início</a>
  <a class="nav-link" href="#stories"><i class="bx bx-collection"></i>Stories</a>
  <a class="nav-link" href="#publicacoes"><i class="bx bx-grid-alt"></i>Posts</a>
  <a class="nav-link" href="#perfil"><i class="bx bx-user"></i>Perfil</a>
</nav>

</body>
</html>
