document.addEventListener("DOMContentLoaded", () => {
  // 1. Alternar menu do cabeçalho
  const btnMenu = document.getElementById("btn-menu");
  const menuDropdown = document.getElementById("menu-dropdown");

  if (btnMenu && menuDropdown) {
    btnMenu.addEventListener("click", () => {
      menuDropdown.classList.toggle("oculto");
    });
  }

  // 2. Delegação de eventos no feed (curtir, salvar e focar comentário)
  const feedPosts = document.getElementById("feed-posts");

  if (feedPosts) {
    feedPosts.addEventListener("click", (evento) => {
      // Curtir postagem
      const btnLike = evento.target.closest(".btn-like");
      if (btnLike) {
        const icon = btnLike.querySelector("i");
        const post = btnLike.closest(".post");
        const countEl = post.querySelector(".like-count");

        let count = Number(countEl.textContent) || 0;
        const curtido = icon.classList.toggle("bxs-heart");

        icon.classList.toggle("bx-heart", !curtido);
        btnLike.classList.toggle("curtido", curtido);
        countEl.textContent = curtido ? count + 1 : Math.max(0, count - 1);
        return;
      }

      // Salvar postagem
      const btnSave = evento.target.closest(".btn-save");
      if (btnSave) {
        const icon = btnSave.querySelector("i");
        const salvo = icon.classList.toggle("bxs-bookmark");
        icon.classList.toggle("bx-bookmark", !salvo);
        return;
      }

      // Focar campo de comentário ao clicar no balão
      const btnCommentFocus = evento.target.closest(".btn-comment-focus");
      if (btnCommentFocus) {
        const post = btnCommentFocus.closest(".post");
        const input = post.querySelector(".comment-form input");
        if (input) input.focus();
      }
    });

    // 3. Enviar novo comentário
    feedPosts.addEventListener("submit", (evento) => {
      const form = evento.target.closest(".comment-form");
      if (!form) return;

      evento.preventDefault();
      const input = form.querySelector("input");
      const texto = input.value.trim();
      if (!texto) return;

      const lista = form.closest(".post").querySelector(".comment-list");
      const li = document.createElement("li");
      const autor = document.createElement("strong");

      autor.textContent = "Você: ";
      li.appendChild(autor);
      li.append(texto);

      lista.appendChild(li);
      input.value = "";
    });
  }

  // 4. Visualizar Story no modal e adicionar novo Story
  const storiesRow = document.querySelector(".stories-row");
  const btnAddStory = document.getElementById("btn-add-story");
  const storyModal = document.getElementById("story-modal");
  const storyModalUser = document.getElementById("story-modal-user");
  const storyModalImg = document.getElementById("story-modal-img");
  const closeStoryModal = document.getElementById("close-story-modal");

  function abrirStory(usuario, imagemUrl) {
    if (!storyModal) return;
    storyModalUser.textContent = `Story de ${usuario}`;
    storyModalImg.src = imagemUrl;
    storyModal.classList.remove("oculto");
  }

  function fecharStory() {
    if (!storyModal) return;
    storyModal.classList.add("oculto");
    storyModalImg.src = "";
  }

  if (storiesRow) {
    storiesRow.addEventListener("click", (evento) => {
      const storyItem = evento.target.closest(".story-item");
      if (!storyItem) return;

      abrirStory(storyItem.dataset.storyUser, storyItem.dataset.storyImg);
    });
  }

  if (btnAddStory && storiesRow) {
    btnAddStory.addEventListener("click", () => {
      const nome = prompt("Digite seu nome para o story:");
      if (!nome || !nome.trim()) return;

      const imagemPadrao =
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80";

      const novoStory = document.createElement("button");
      novoStory.type = "button";
      novoStory.className = "story-btn story-item";
      novoStory.dataset.storyUser = nome.trim();
      novoStory.dataset.storyImg = imagemPadrao;

      novoStory.innerHTML = `
        <div class="story-ring story-ring-gradient">
          <div class="story-ring-inner">
            <img src="${imagemPadrao}" alt="Foto de perfil" class="avatar-img" />
          </div>
        </div>
        <span class="story-name"></span>
      `;
      novoStory.querySelector(".story-name").textContent = nome.trim();

      // Insere logo após o botão "+ Seu story"
      btnAddStory.insertAdjacentElement("afterend", novoStory);
    });
  }

  if (closeStoryModal) {
    closeStoryModal.addEventListener("click", fecharStory);
  }

  if (storyModal) {
    storyModal.addEventListener("click", (evento) => {
      if (evento.target === storyModal) {
        fecharStory();
      }
    });
  }

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && storyModal && !storyModal.classList.contains("oculto")) {
      fecharStory();
    }
  });
});