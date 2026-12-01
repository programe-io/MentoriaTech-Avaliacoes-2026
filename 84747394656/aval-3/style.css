
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>InstaClone</title>

    <!-- Tailwind CSS via CDN -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <!-- Ícones -->
    <script src="https://unpkg.com/lucide@latest"></script>

    <!-- Classes reutilizáveis e estilos personalizados -->
    <style type="text/tailwindcss">
        @theme {
            --color-instagram: #e1306c;
        }

        @layer components {
            .nav-link {
                @apply flex items-center gap-4 rounded-lg p-3 text-gray-800 hover:bg-gray-100 transition;
            }

            .story {
                @apply flex flex-col items-center gap-1 min-w-[75px] cursor-pointer;
            }

            .story-image {
                @apply h-16 w-16 rounded-full border-[3px] border-pink-500 p-[2px] object-cover;
            }

            .user-avatar {
                @apply h-10 w-10 rounded-full object-cover;
            }

            .suggestion {
                @apply flex items-center justify-between mb-4;
            }

            .action-icon {
                @apply cursor-pointer hover:text-gray-500 transition;
            }
        }
    </style>
</head>

<body class="bg-gray-50 text-gray-900">

    <!-- TOPO / HEADER -->
    <header class="fixed top-0 z-50 w-full border-b bg-white">
        <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">

            <!-- Logo -->
            <h1 class="text-2xl font-bold tracking-tight">
                Insta<span class="text-pink-600">Clone</span>
            </h1>

            <!-- Busca -->
            <div class="hidden md:block">
                <input
                    type="text"
                    placeholder="Pesquisar"
                    class="w-64 rounded-lg bg-gray-100 px-4 py-2 outline-none focus:ring-2 focus:ring-pink-300"
                >
            </div>

            <!-- Navegação -->
            <nav class="flex items-center gap-5">
                <i data-lucide="home" class="cursor-pointer"></i>
                <i data-lucide="send" class="cursor-pointer"></i>
                <i data-lucide="plus-square" class="cursor-pointer"></i>
                <i data-lucide="compass" class="hidden cursor-pointer sm:block"></i>
                <i data-lucide="heart" class="hidden cursor-pointer sm:block"></i>

                <img
                    src="https://i.pravatar.cc/100?img=12"
                    class="h-8 w-8 rounded-full object-cover"
                    alt="Meu perfil"
                >
            </nav>

        </div>
    </header>

    <!-- CONTAINER PRINCIPAL -->
    <main class="mx-auto flex max-w-6xl justify-center gap-10 px-4 pt-24">

        <!-- FEED -->
        <section class="w-full max-w-[470px]">

            <!-- STORIES -->
            <div class="mb-6 flex gap-4 overflow-x-auto rounded-xl border bg-white p-4">

                <div class="story">
                    <img src="https://i.pravatar.cc/100?img=11" class="story-image" alt="Story de Ana">
                    <span class="text-xs">Seu story</span>
                </div>

                <div class="story">
                    <img src="https://i.pravatar.cc/100?img=5" class="story-image" alt="Story de Lucas">
                    <span class="text-xs">lucas</span>
                </div>

                <div class="story">
                    <img src="https://i.pravatar.cc/100?img=9" class="story-image" alt="Story de Maria">
                    <span class="text-xs">maria</span>
                </div>

                <div class="story">
                    <img src="https://i.pravatar.cc/100?img=15" class="story-image" alt="Story de Pedro">
                    <span class="text-xs">pedro</span>
                </div>

                <div class="story">
                    <img src="https://i.pravatar.cc/100?img=20" class="story-image" alt="Story de Julia">
                    <span class="text-xs">julia</span>
                </div>

                <div class="story">
                    <img src="https://i.pravatar.cc/100?img=25" class="story-image" alt="Story de Bruno">
                    <span class="text-xs">bruno</span>
                </div>

            </div>

            <!-- CARD DE POSTAGEM -->
            <article class="mb-6 overflow-hidden rounded-xl border bg-white">

                <!-- Cabeçalho da postagem -->
                <div class="flex items-center justify-between p-3">

                    <div class="flex items-center gap-3">
                        <img
                            src="https://i.pravatar.cc/100?img=32"
                            class="user-avatar"
                            alt="Foto de perfil"
                        >

                        <div>
                            <h3 class="text-sm font-semibold">carolina.silva</h3>
                            <p class="text-xs text-gray-500">São Paulo, Brasil</p>
                        </div>
                    </div>

                    <i data-lucide="more-horizontal" class="cursor-pointer"></i>
                </div>

                <!-- Imagem da postagem -->
                <img
                    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900"
                    class="w-full object-cover"
                    alt="Paisagem de viagem"
                >

                <!-- Ações -->
                <div class="p-4">

                    <div class="mb-3 flex items-center justify-between">
                        <div class="flex gap-4">
                            <button onclick="curtir(this)" aria-label="Curtir">
                                <i data-lucide="heart" class="action-icon"></i>
                            </button>

                            <i data-lucide="message-circle" class="action-icon"></i>
                            <i data-lucide="send" class="action-icon"></i>
                        </div>

                        <i data-lucide="bookmark" class="action-icon"></i>
                    </div>

                    <!-- Curtidas -->
                    <p class="mb-2 text-sm font-semibold">
                        1.245 curtidas
                    </p>

                    <!-- Legenda -->
                    <p class="text-sm">
                        <strong>carolina.silva</strong>
                        Aproveitando cada momento e admirando as belezas da natureza! 🌎❤️
                    </p>

                    <p class="mt-2 text-xs text-gray-400">
                        Ver todos os 35 comentários
                    </p>

                    <p class="mt-2 text-xs text-gray-400">
                        HÁ 2 HORAS
                    </p>

                </div>

                <!-- Campo de comentário -->
                <div class="flex items-center justify-between border-t p-3">
                    <input
                        type="text"
                        placeholder="Adicione um comentário..."
                        class="w-full text-sm outline-none"
                    >
                    <button class="font-semibold text-blue-500">
                        Publicar
                    </button>
                </div>

            </article>

            <!-- SEGUNDA POSTAGEM -->
            <article class="mb-6 overflow-hidden rounded-xl border bg-white">

                <div class="flex items-center justify-between p-3">
                    <div class="flex items-center gap-3">
                        <img src="https://i.pravatar.cc/100?img=44"
                             class="user-avatar" alt="Perfil de usuário">

                        <div>
                            <h3 class="text-sm font-semibold">marcos.fotografia</h3>
                            <p class="text-xs text-gray-500">Rio de Janeiro</p>
                        </div>
                    </div>

                    <i data-lucide="more-horizontal"></i>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900"
                    class="w-full object-cover"
                    alt="Mar e ondas"
                >

                <div class="p-4">
                    <div class="mb-3 flex justify-between">
                        <div class="flex gap-4">
                            <i data-lucide="heart" class="action-icon"></i>
                            <i data-lucide="message-circle" class="action-icon"></i>
                            <i data-lucide="send" class="action-icon"></i>
                        </div>
                        <i data-lucide="bookmark" class="action-icon"></i>
                    </div>

                    <p class="text-sm font-semibold">856 curtidas</p>

                    <p class="mt-2 text-sm">
                        <strong>marcos.fotografia</strong>
                        O mar sempre tem algo especial para mostrar! 🌊
                    </p>
                </div>

            </article>

        </section>

        <!-- SIDEBAR -->
        <aside class="hidden w-80 pt-4 lg:block">

            <!-- Perfil -->
            <div class="mb-8 flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <img
                        src="https://i.pravatar.cc/100?img=12"
                        class="h-12 w-12 rounded-full"
                        alt="Meu perfil"
                    >

                    <div>
                        <h3 class="text-sm font-semibold">meu_usuario</h3>
                        <p class="text-sm text-gray-500">Meu nome</p>
                    </div>
                </div>

                <button class="text-xs font-semibold text-blue-500">
                    Mudar
                </button>
            </div>

            <!-- Sugestões -->
            <div class="mb-5 flex justify-between">
                <h3 class="text-sm font-semibold text-gray-500">
                    Sugestões para você
                </h3>

                <button class="text-xs font-semibold">
                    Ver tudo
                </button>
            </div>

            <!-- Usuários sugeridos -->
            <div class="suggestion">
                <div class="flex items-center gap-3">
                    <img src="https://i.pravatar.cc/100?img=21"
                         class="user-avatar" alt="Perfil sugerido">
                    <div>
                        <h4 class="text-sm font-semibold">ana.lima</h4>
                        <p class="text-xs text-gray-400">Seguido por amigos</p>
                    </div>
                </div>

                <button class="text-xs font-semibold text-blue-500">
                    Seguir
                </button>
            </div>

            <div class="suggestion">
                <div class="flex items-center gap-3">
                    <img src="https://i.pravatar.cc/100?img=27"
                         class="user-avatar" alt="Perfil sugerido">
                    <div>
                        <h4 class="text-sm font-semibold">pedro.dev</h4>
                        <p class="text-xs text-gray-400">Novo no Instagram</p>
                    </div>
                </div>

                <button class="text-xs font-semibold text-blue-500">
                    Seguir
                </button>
            </div>

            <div class="suggestion">
                <div class="flex items-center gap-3">
                    <img src="https://i.pravatar.cc/100?img=36"
                         class="user-avatar" alt="Perfil sugerido">
                    <div>
                        <h4 class="text-sm font-semibold">juliana_</h4>
                        <p class="text-xs text-gray-400">Seguido por amigos</p>
                    </div>
                </div>

                <button class="text-xs font-semibold text-blue-500">
                    Seguir
                </button>
            </div>

            <div class="suggestion">
                <div class="flex items-center gap-3">
                    <img src="https://i.pravatar.cc/100?img=48"
                         class="user-avatar" alt="Perfil sugerido">
                    <div>
                        <h4 class="text-sm font-semibold">bruno.photo</h4>
                        <p class="text-xs text-gray-400">Sugestão para você</p>
                    </div>
                </div>

                <button class="text-xs font-semibold text-blue-500">
                    Seguir
                </button>
            </div>

            <!-- Rodapé -->
            <footer class="mt-8 text-xs leading-6 text-gray-400">
                Sobre · Ajuda · Imprensa · API · Carreiras
                <br>
                Privacidade · Termos · Localizações
                <br><br>
                © 2026 INSTACLONE
            </footer>

        </aside>

    </main>

    <!-- MENU MOBILE INFERIOR -->
    <nav class="fixed bottom-0 z-50 flex w-full justify-around border-t bg-white p-4 lg:hidden">

        <i data-lucide="home" class="cursor-pointer"></i>
        <i data-lucide="search" class="cursor-pointer"></i>
        <i data-lucide="plus-square" class="cursor-pointer"></i>
        <i data-lucide="heart" class="cursor-pointer"></i>

        <img
            src="https://i.pravatar.cc/100?img=12"
            class="h-6 w-6 rounded-full"
            alt="Meu perfil"
        >

    </nav>

    <!-- JavaScript -->
    <script>
        lucide.createIcons();

        function curtir(botao) {
            const icone = botao.querySelector("svg");

            if (icone) {
                const curtido = icone.getAttribute("fill") === "red";

                icone.setAttribute("fill", curtido ? "none" : "red");
                icone.setAttribute("color", curtido ? "currentColor" : "red");
            }
        }
    </script>

</body>
</html>
