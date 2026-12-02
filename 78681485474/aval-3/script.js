document.addEventListener("DOMContentLoaded", () => {
  const donoPerfil = "Ryan";

  // 1. Interação de Curtir nas postagens
  const botoesCurtir = document.querySelectorAll('button[aria-label="Curtir"]');
  botoesCurtir.forEach((botao) => {
    botao.addEventListener("click", () => {
      const post = botao.closest("article");
      const icone = botao.querySelector("i");
      const contadorEl = post.querySelector("p.font-semibold");

      let curtidas = contadorEl
        ? parseInt(contadorEl.textContent.replace(/\D/g, ""), 10) || 0
        : 0;

      const curtiu = botao.dataset.curtido === "true";

      if (!curtiu) {
        curtidas += 1;
        botao.dataset.curtido = "true";
        if (icone) {
          icone.classList.remove("bx-heart");
          icone.classList.add("bxs-heart", "text-red-500");
        }
      } else {
        curtidas = Math.max(0, curtidas - 1);
        botao.dataset.curtido = "false";
        if (icone) {
          icone.classList.remove("bxs-heart", "text-red-500");
          icone.classList.add("bx-heart");
        }
      }

      if (contadorEl) {
        contadorEl.textContent = `${curtidas.toLocaleString("pt-BR")} curtidas`;
      }
    });
  });

  // 2. Interação de Salvar postagem
  const botoesSalvar = document.querySelectorAll('button[aria-label="Salvar"]');
  botoesSalvar.forEach((botao) => {
    botao.addEventListener("click", () => {
      const icone = botao.querySelector("i");
      const salvou = botao.dataset.salvou === "true";

      botao.dataset.salvou = (!salvou).toString();
      if (icone) {
        icone.classList.toggle("bx-bookmark", salvou);
        icone.classList.toggle("bxs-bookmark", !salvou);
      }
    });
  });

  // 3. Interação de Comentar nas postagens
  const botoesComentar = document.querySelectorAll('button[aria-label="Comentar"]');
  botoesComentar.forEach((botao) => {
    botao.addEventListener("click", () => {
      const post = botao.closest("article");
      const comentarioTexto = prompt(`Comentar na postagem como ${donoPerfil}:`);

      if (!comentarioTexto || !comentarioTexto.trim()) return;

      let listaComentarios = post.querySelector(".comentarios-lista");
      if (!listaComentarios) {
        listaComentarios = document.createElement("div");
        listaComentarios.className = "comentarios-lista mt-2 space-y-1 text-sm";
        const legenda = post.querySelector("p.text-sm:not(.font-semibold)");
        if (legenda) {
          legenda.insertAdjacentElement("afterend", listaComentarios);
        } else {
          post.querySelector(".p-3")?.appendChild(listaComentarios);
        }
      }

      const item = document.createElement("p");
      const autorSpan = document.createElement("span");
      autorSpan.className = "font-semibold mr-1";
      autorSpan.textContent = donoPerfil;

      item.appendChild(autorSpan);
      item.appendChild(document.createTextNode(comentarioTexto.trim()));
      listaComentarios.appendChild(item);
    });
  });

  // 4. Adicionar novo Story do Ryan
  const storiesContainer = document.querySelector("section .flex.overflow-x-auto");
  const primeiroStory = storiesContainer?.firstElementChild;

  if (primeiroStory && storiesContainer) {
    primeiroStory.addEventListener("click", () => {
      const legendaStory = prompt(`Novo story de ${donoPerfil} (ex: Estrada, Trilha, Garagem):`);
      if (!legendaStory || !legendaStory.trim()) return;

      const novoStory = document.createElement("div");
      novoStory.className = "flex flex-col items-center flex-shrink-0 cursor-pointer";
      novoStory.innerHTML = `
        <div class="w-16 h-16 rounded-full p-0.5 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
          <div class="w-full h-full rounded-full bg-white p-0.5">
            <div class="w-full h-full rounded-full bg-slate-900 text-white text-xs font-semibold flex items-center justify-center overflow-hidden px-1 text-center">
              <span>${donoPerfil}</span>
            </div>
          </div>
        </div>
        <span class="text-xs mt-1 w-16 text-center truncate">${legendaStory.trim()}</span>
      `;

      primeiroStory.insertAdjacentElement("afterend", novoStory);
    });
  }

  // 5. Botão de Menu no cabeçalho
  const botaoMenu = document.querySelector('header button[aria-label="Menu"]');
  if (botaoMenu) {
    botaoMenu.addEventListener("click", () => {
      alert(`Feed de motos de ${donoPerfil} • Início e Perfil`);
    });
  }
});