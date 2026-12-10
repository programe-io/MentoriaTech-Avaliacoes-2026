
document.addEventListener("DOMContentLoaded", function () {

  // 1. Criar estrutura principal
  document.body.innerHTML = `
    <header class="bg-indigo-950 text-white p-6 text-center">
      <h1 class="text-4xl font-bold">MUNDO CSS</h1>
      <p class="mt-2">Aprenda desenvolvimento web na prática</p>
    </header>

    <nav class="bg-indigo-700 text-white p-4 flex flex-wrap justify-center gap-6">
      <a href="#inicio">Início</a>
      <a href="#sobre">Sobre CSS</a>
      <a href="#comandos">Comandos</a>
      <a href="#contato">Contato</a>
    </nav>

    <main class="bg-slate-100 p-6">

      <section id="inicio" class="text-center py-12">
        <h2 class="text-3xl font-bold text-indigo-900">
          Bem-vindo ao Mundo CSS!
        </h2>
        <p class="mt-4">Explore cores, fontes, animações e layouts.</p>
        <button id="iniciar" class="bg-indigo-700 text-white px-6 py-3 rounded-lg mt-6">
          Explorar projeto
        </button>
      </section>

      <section id="sobre" class="bg-white p-8 rounded-xl shadow max-w-5xl mx-auto mb-10">
        <h2 class="text-2xl font-bold text-indigo-800 mb-4">O que é CSS?</h2>
        <p>
          CSS é uma linguagem utilizada para estilizar páginas HTML.
          Ela controla cores, fontes, tamanhos, espaçamentos e layouts.
        </p>
      </section>

      <section id="comandos" class="max-w-6xl mx-auto mb-12">
        <h2 class="text-3xl font-bold text-center mb-8">Recursos do CSS</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div class="bg-white p-6 rounded-xl shadow">
            <h3 class="font-bold text-xl text-indigo-700">Cores</h3>
            <p>Personalização das cores da página.</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow">
            <h3 class="font-bold text-xl text-indigo-700">Tipografia</h3>
            <p>Alteração das fontes e tamanhos dos textos.</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow">
            <h3 class="font-bold text-xl text-indigo-700">Flexbox</h3>
            <p>Organização dos elementos em linhas e colunas.</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow">
            <h3 class="font-bold text-xl text-indigo-700">Grid</h3>
            <p>Criação de layouts organizados em grades.</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow">
            <h3 class="font-bold text-xl text-indigo-700">Animações</h3>
            <p>Movimentos e efeitos visuais nos elementos.</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow">
            <h3 class="font-bold text-xl text-indigo-700">Responsividade</h3>
            <p>Adaptação para celulares e computadores.</p>
          </div>

        </div>
      </section>

      <section class="bg-indigo-900 text-white p-8 rounded-xl max-w-5xl mx-auto text-center">
        <h2 class="text-2xl font-bold">Área interativa</h2>
        <p id="texto-interativo" class="my-4">
          Clique nos botões para testar as funcionalidades.
        </p>

        <div class="flex flex-wrap justify-center gap-3">
          <button id="mudar-cor" class="bg-yellow-400 text-black px-4 py-2 rounded-lg">
            Mudar cor
          </button>

          <button id="aumentar" class="bg-white text-indigo-900 px-4 py-2 rounded-lg">
            Aumentar texto
          </button>

          <button id="mensagem" class="bg-green-500 text-white px-4 py-2 rounded-lg">
            Mostrar mensagem
          </button>
        </div>
      </section>

      <section id="contato" class="text-center py-12">
        <h2 class="text-2xl font-bold">Continue aprendendo!</h2>
        <p class="mt-3">A programação transforma ideias em projetos.</p>
      </section>

    </main>

    <footer class="bg-indigo-950 text-white text-center p-6">
      <p>Projeto Mundo CSS - 2026</p>
      <p class="text-sm mt-2">HTML, CSS, Tailwind CSS e JavaScript</p>
    </footer>
  `;

  // 2. Selecionar elementos
  const botaoIniciar = document.getElementById("iniciar");
  const botaoCor = document.getElementById("mudar-cor");
  const botaoAumentar = document.getElementById("aumentar");
  const botaoMensagem = document.getElementById("mensagem");
  const texto = document.getElementById("texto-interativo");

  // 3. Navegar até os recursos
  botaoIniciar.addEventListener("click", function () {
    document.getElementById("comandos").scrollIntoView({
      behavior: "smooth"
    });
  });

  // 4. Mudar a cor do texto
  botaoCor.addEventListener("click", function () {
    texto.classList.toggle("text-yellow-300");
  });

  // 5. Aumentar o tamanho do texto
  botaoAumentar.addEventListener("click", function () {
    texto.classList.toggle("text-2xl");
  });

  // 6. Mostrar mensagem
  botaoMensagem.addEventListener("click", function () {
    texto.textContent = "Parabéns! Você está explorando o desenvolvimento web!";
  });

  // 7. Efeito nos cartões
  const cartoes = document.querySelectorAll("#comandos div.bg-white");

  cartoes.forEach(function (cartao) {
    cartao.addEventListener("mouseenter", function () {
      cartao.classList.add("scale-105");
    });

    cartao.addEventListener("mouseleave", function () {
      cartao.classList.remove("scale-105");
    });
  });

  // 8. Mensagem no console
  console.log("Projeto Mundo CSS carregado com sucesso!");

});
