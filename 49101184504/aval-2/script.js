
document.addEventListener("DOMContentLoaded", function () {

  document.body.innerHTML = `
    <header class="bg-indigo-700 text-white p-6 text-center">
      <h1 class="text-3xl font-bold">Mundo CSS</h1>
      <p>Aprenda a criar páginas bonitas e modernas!</p>
    </header>

    <main class="bg-slate-100 min-h-screen p-6">

      <section class="text-center py-12">
        <h2 class="text-3xl font-bold text-indigo-800 mb-4">
          Bem-vindo ao Mundo CSS!
        </h2>

        <p class="text-lg max-w-2xl mx-auto">
          O CSS é responsável pela aparência das páginas da internet.
          Com ele podemos adicionar cores, fontes, tamanhos e layouts.
        </p>

        <button id="botao"
          class="bg-indigo-700 text-white px-6 py-3 rounded-lg mt-6 hover:bg-indigo-900">
          Clique para aprender
        </button>

        <p id="mensagem" class="mt-4 font-bold text-indigo-700"></p>
      </section>

      <section class="max-w-5xl mx-auto py-10">
        <h2 class="text-2xl font-bold text-center mb-8">
          Principais recursos do CSS
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div class="bg-white p-6 rounded-xl shadow text-center">
            <h3 class="text-xl font-bold text-indigo-700 mb-3">Cores</h3>
            <p>Personalizam o fundo e os textos de uma página.</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow text-center">
            <h3 class="text-xl font-bold text-indigo-700 mb-3">Fontes</h3>
            <p>Definem o estilo e o tamanho das letras.</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow text-center">
            <h3 class="text-xl font-bold text-indigo-700 mb-3">Layout</h3>
            <p>Organiza os elementos e espaços do site.</p>
          </div>

        </div>
      </section>

      <section class="bg-indigo-700 text-white text-center p-10 rounded-xl max-w-5xl mx-auto">
        <h2 class="text-2xl font-bold mb-4">CSS e Tailwind CSS</h2>
        <p>
          O Tailwind CSS utiliza classes prontas para facilitar
          a criação de páginas modernas e responsivas.
        </p>
      </section>

    </main>

    <footer class="bg-slate-900 text-white text-center p-6">
      <p>Projeto Mundo CSS - 2026</p>
      <p>Desenvolvido para fins educativos.</p>
    </footer>
  `;

  const botao = document.getElementById("botao");
  const mensagem = document.getElementById("mensagem");

  botao.addEventListener("click", function () {
    mensagem.textContent =
      "Parabéns! Você está aprendendo sobre CSS e desenvolvimento web!";
  });

});
