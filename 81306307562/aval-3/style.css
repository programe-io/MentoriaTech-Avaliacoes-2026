<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>Instagram Clone</title>

  <script src="https://cdn.tailwindcss.com"></script>

  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            instagram: {
              blue: "#0095f6",
              border: "#dbdbdb",
              background: "#fafafa"
            }
          }
        }
      }
    };
  </script>
</head>

<body class="min-h-screen bg-instagram-background text-zinc-950 antialiased">

  <!-- Cabeçalho -->
  <header class="sticky top-0 z-50 border-b border-instagram-border bg-white/95 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">

      <!-- Logo -->
      <a href="#" class="text-2xl font-bold tracking-tight">
        Instagram
      </a>

      <!-- Pesquisa -->
      <div class="hidden w-full max-w-64 md:block">
        <label for="search" class="sr-only">Pesquisar</label>

        <div class="relative">
          <svg
            class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.8"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m21 21-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
            />
          </svg>

          <input
            id="search"
            type="search"
            placeholder="Pesquisar"
            class="w-full rounded-lg bg-zinc-100 py-2 pl-10 pr-4 text-sm outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-instagram-blue/30"
          >
        </div>
      </div>

      <!-- Navegação -->
      <nav class="flex items-center gap-4" aria-label="Navegação principal">
        <a href="#" aria-label="Página inicial" class="transition hover:opacity-60">
          <svg
            class="h-6 w-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.8"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m2.25 12 8.954-8.955a1.125 1.125 0 0 1 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-6.75h4.5V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"
            />
          </svg>
        </a>

        <a href="#" aria-label="Mensagens" class="hidden transition hover:opacity-60 sm:block">
          <svg
            class="h-6 w-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.8"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M8.625 9.75 12 12m0 0 3.375-2.25M12 12v3.75m9-3.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </a>

        <button
          type="button"
          aria-label="Criar publicação"
          class="transition hover:opacity-60"
        >
          <svg
            class="h-6 w-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.8"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="5"
            />
          </svg>
        </button>

        <a href="#" aria-label="Notificações" class="transition hover:opacity-60">
          <svg
            class="h-6 w-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.8"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 8.25c0-2.485-2.239-4.5-5-4.5-1.74 0-3.273.8-4 2.014C11.273 4.55 9.74 3.75 8 3.75c-2.761 0-5 2.015-5 4.5 0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        </a>

        <button
          type="button"
          aria-label="Abrir perfil"
          class="h-8 w-8 overflow-hidden rounded-full ring-1 ring-zinc-300"
        >
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Foto do perfil"
            class="h-full w-full object-cover"
          >
        </button>
      </nav>
    </div>
  </header>

  <!-- Conteúdo principal -->
  <main class="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-0 py-6 md:px-4 lg:grid-cols-[minmax(0,630px)_320px]">

    <!-- Coluna do feed -->
    <section class="min-w-0" aria-label="Feed de publicações">

      <!-- Stories -->
      <div class="mb-6 overflow-hidden border-y border-instagram-border bg-white py-4 sm:rounded-lg sm:border">
        <div class="flex gap-4 overflow-x-auto px-4">

          <article class="w-16 shrink-0 text-center">
            <button type="button" class="w-full">
              <div class="mx-auto rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5">
                <div class="rounded-full bg-white p-0.5">
                  <img
                    src="https://i.pravatar.cc/100?img=1"
                    alt="Story de Ana"
                    class="h-14 w-14 rounded-full object-cover"
                  >
                </div>
              </div>
              <span class="mt-1 block truncate text-xs">ana.dev</span>
            </button>
          </article>

          <article class="w-16 shrink-0 text-center">
            <button type="button" class="w-full">
              <div class="mx-auto rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5">
                <div class="rounded-full bg-white p-0.5">
                  <img
                    src="https://i.pravatar.cc/100?img=5"
                    alt="Story de Carlos"
                    class="h-14 w-14 rounded-full object-cover"
                  >
                </div>
              </div>
              <span class="mt-1 block truncate text-xs">carlos.design</span>
            </button>
          </article>

          <article class="w-16 shrink-0 text-center">
            <button type="button" class="w-full">
              <div class="mx-auto rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5">
                <div class="rounded-full bg-white p-0.5">
                  <img
                    src="https://i.pravatar.cc/100?img=9"
                    alt="Story de Júlia"
                    class="h-14 w-14 rounded-full object-cover"
                  >
                </div>
              </div>
              <span class="mt-1 block truncate text-xs">julia.codes</span>
            </button>
          </article>

          <article class="w-16 shrink-0 text-center">
            <button type="button" class="w-full">
              <div class="mx-auto rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5">
                <div class="rounded-full bg-white p-0.5">
                  <img
                    src="https://i.pravatar.cc/100?img=15"
                    alt="Story de Marcos"
                    class="h-14 w-14 rounded-full object-cover"
                  >
                </div>
              </div>
              <span class="mt-1 block truncate text-xs">marcos.ui</span>
            </button>
          </article>

          <article class="w-16 shrink-0 text-center">
            <button type="button" class="w-full">
              <div class="mx-auto rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5">
                <div class="rounded-full bg-white p-0.5">
                  <img
                    src="https://i.pravatar.cc/100?img=20"
                    alt="Story de Luana"
                    class="h-14 w-14 rounded-full object-cover"
                  >
                </div>
              </div>
              <span class="mt-1 block truncate text-xs">luana.photo</span>
            </button>
          </article>

          <article class="w-16 shrink-0 text-center">
            <button type="button" class="w-full">
              <div class="mx-auto rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5">
                <div class="rounded-full bg-white p-0.5">
                  <img
                    src="https://i.pravatar.cc/100?img=32"
                    alt="Story de Pedro"
                    class="h-14 w-14 rounded-full object-cover"
                  >
                </div>
              </div>
              <span class="mt-1 block truncate text-xs">pedro.tech</span>
            </button>
          </article>

        </div>
      </div>

      <!-- Lista de publicações -->
      <div class="space-y-6">

        <!-- Publicação -->
        <article class="overflow-hidden border-y border-instagram-border bg-white sm:rounded-lg sm:border">

          <!-- Autor -->
          <header class="flex items-center justify-between px-4 py-3">
            <div class="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/100?img=5"
                alt="Foto de Carlos"
                class="h-9 w-9 rounded-full object-cover"
              >

              <div>
                <a href="#" class="block text-sm font-semibold hover:opacity-60">
                  carlos.design
                </a>
                <p class="text-xs text-zinc-500">São Paulo, Brasil</p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Mais opções"
              class="rounded-full px-2 py-1 text-xl font-bold hover:bg-zinc-100"
            >
              ...
            </button>
          </header>

          <!-- Imagem -->
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
            alt="Notebook exibindo um projeto de desenvolvimento"
            class="aspect-square w-full object-cover"
          >

          <!-- Ações -->
          <div class="flex items-center justify-between px-4 pt-3">
            <div class="flex items-center gap-4">
              <button type="button" aria-label="Curtir" class="transition hover:opacity-60">
                <svg
                  class="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.8"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 8.25c0-2.485-2.239-4.5-5-4.5-1.74 0-3.273.8-4 2.014C11.273 4.55 9.74 3.75 8 3.75c-2.761 0-5 2.015-5 4.5 0 7.22 9 12 9 12s9-4.78 9-12Z"
                  />
                </svg>
              </button>

              <button type="button" aria-label="Comentar" class="transition hover:opacity-60">
                <svg
                  class="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.8"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M8.625 9.75 12 12m0 0 3.375-2.25M12 12v3.75m9-3.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </button>

              <button type="button" aria-label="Compartilhar" class="transition hover:opacity-60">
                <svg
                  class="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.8"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m3.75 12 16.5-8.25-6.75 16.5-2.25-6-7.5-2.25Zm7.5 2.25 3-3"
                  />
                </svg>
              </button>
            </div>

            <button type="button" aria-label="Salvar" class="transition hover:opacity-60">
              <svg
                class="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.8"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 16.5 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
                />
              </svg>
            </button>
          </div>

          <!-- Informações -->
          <div class="space-y-2 px-4 pb-3 pt-3 text-sm">
            <p class="font-semibold">1.284 curtidas</p>

            <p>
              <a href="#" class="font-semibold">carlos.design</a>
              Construindo uma nova interface com Tailwind CSS.
              <span class="text-instagram-blue">#frontend #tailwindcss</span>
            </p>

            <button type="button" class="block text-zinc-500">
              Ver todos os 48 comentários
            </button>

            <p class="text-[11px] uppercase text-zinc-400">
              Há 2 horas
            </p>
          </div>

          <!-- Comentário -->
          <form class="flex items-center gap-3 border-t border-instagram-border px-4 py-3">
            <label for="comment" class="sr-only">Adicionar comentário</label>

            <input
              id="comment"
              type="text"
              placeholder="Adicione um comentário..."
              class="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500"
            >

            <button
              type="submit"
              class="text-sm font-semibold text-instagram-blue disabled:opacity-40"
            >
              Publicar
            </button>
          </form>

        </article>

        <!-- Próxima publicação -->
        <article class="overflow-hidden border-y border-instagram-border bg-white sm:rounded-lg sm:border">
          <header class="flex items-center justify-between px-4 py-3">
            <div class="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/100?img=9"
                alt="Foto de Júlia"
                class="h-9 w-9 rounded-full object-cover"
              >

              <div>
                <a href="#" class="block text-sm font-semibold">
                  julia.codes
                </a>
                <p class="text-xs text-zinc-500">Rio de Janeiro, Brasil</p>
              </div>
            </div>

            <button type="button" aria-label="Mais opções" class="px-2 text-xl font-bold">
              ...
            </button>
          </header>

          <div class="flex aspect-square items-center justify-center bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-700 p-10 text-center text-white">
            <div>
              <p class="text-sm font-medium uppercase tracking-[0.3em]">
                Desenvolvimento web
              </p>
              <h2 class="mt-4 text-4xl font-bold">
                Crie, teste e evolua.
              </h2>
            </div>
          </div>

          <div class="px-4 py-4 text-sm">
            <p class="font-semibold">836 curtidas</p>
            <p class="mt-2">
              <span class="font-semibold">julia.codes</span>
              Mais um dia transformando ideias em código.
            </p>
          </div>
        </article>

      </div>
    </section>

    <!-- Barra lateral -->
    <aside class="hidden lg:block">
      <div class="sticky top-24">

        <div class="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Foto do usuário"
            class="h-14 w-14 rounded-full object-cover"
          >

          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold">seu_usuario</p>
            <p class="truncate text-sm text-zinc-500">Seu Nome</p>
          </div>

          <button type="button" class="text-xs font-semibold text-instagram-blue">
            Mudar
          </button>
        </div>

        <div class="mt-6 flex items-center justify-between">
          <h2 class="text-sm font-semibold text-zinc-500">
            Sugestões para você
          </h2>
          <a href="#" class="text-xs font-semibold">Ver tudo</a>
        </div>

        <div class="mt-4 space-y-4">

          <div class="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/100?img=22"
              alt="Foto de Marina"
              class="h-9 w-9 rounded-full object-cover"
            >

            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold">marina.frontend</p>
              <p class="truncate text-xs text-zinc-500">Sugestão para você</p>
            </div>

            <button type="button" class="text-xs font-semibold text-instagram-blue">
              Seguir
            </button>
          </div>

          <div class="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/100?img=33"
              alt="Foto de Rafael"
              class="h-9 w-9 rounded-full object-cover"
            >

            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold">rafael.tech</p>
              <p class="truncate text-xs text-zinc-500">Novo no Instagram</p>
            </div>

            <button type="button" class="text-xs font-semibold text-instagram-blue">
              Seguir
            </button>
          </div>

        </div>

        <footer class="mt-8 text-xs leading-5 text-zinc-400">
          <p>Sobre - Ajuda - Imprensa - API - Privacidade</p>
          <p class="mt-4 uppercase">Clone educacional - 2026</p>
        </footer>
      </div>
    </aside>

  </main>

</body>
</html>
