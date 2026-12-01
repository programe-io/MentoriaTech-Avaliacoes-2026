document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Funcionalidade de Curtir (Coração)
  const botoesCurtir = document.querySelectorAll(".bx-heart");
  
  botoesCurtir.forEach((icone) => {
    // Ignora os corações dos menus de navegação (cabeçalho e rodapé)
    if (icone.closest("header") || icone.closest("nav")) return;

    icone.parentElement.addEventListener("click", () => {
      if (icone.classList.contains("bx-heart")) {
        icone.classList.remove("bx-heart");
        icone.classList.add("bxs-heart", "text-red-500"); // Fica vermelho preenchido
      } else {
        icone.classList.remove("bxs-heart", "text-red-500");
        icone.classList.add("bx-heart"); // Volta ao normal
      }
    });
  });

  // 2. Funcionalidade de Favoritar / Salvar Post (Bookmark)
  const botoesSalvar = document.querySelectorAll(".bx-bookmark");

  botoesSalvar.forEach((icone) => {
    icone.parentElement.addEventListener("click", () => {
      if (icone.classList.contains("bx-bookmark")) {
        icone.classList.remove("bx-bookmark");
        icone.classList.add("bxs-bookmark", "text-slate-900");
      } else {
        icone.classList.remove("bxs-bookmark", "text-slate-900");
        icone.classList.add("bx-bookmark");
      }
    });
  });

  // 3. Funcionalidade do botão "Seguir" na barra lateral
  const botoesSeguir = document.querySelectorAll("aside button");

  botoesSeguir.forEach((botao) => {
    if (botao.textContent.trim() === "Seguir") {
      botao.addEventListener("click", () => {
        if (botao.textContent.trim() === "Seguir") {
          botao.textContent = "Seguindo";
          botao.classList.remove("text-blue-500");
          botao.classList.add("text-gray-500");
        } else {
          botao.textContent = "Seguir";
          botao.classList.remove("text-gray-500");
          botao.classList.add("text-blue-500");
        }
      });
    }
  });

  // 4. Barra de pesquisa filtrando postagens
  const campoPesquisa = document.querySelector("header input");
  const postagens = document.querySelectorAll("article");

  if (campoPesquisa) {
    campoPesquisa.addEventListener("input", (e) => {
      const termo = e.target.value.toLowerCase();

      postagens.forEach((post) => {
        const textoPost = post.innerText.toLowerCase();
        if (textoPost.includes(termo)) {
          post.style.display = "block";
        } else {
          post.style.display = "none";
        }
      });
    });
  }

});