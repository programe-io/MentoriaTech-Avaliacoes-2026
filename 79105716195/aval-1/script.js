const photo = (id, width = 700, height = 700) =>
        `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=85`;

      const storiesData = [
        { name: "seu_story", avatar: photo("photo-1534528741775-53994a69daeb", 100, 100), image: photo("photo-1534528741775-53994a69daeb"), caption: "Um dia de cada vez ✨" },
        { name: "marina", avatar: photo("photo-1531123897727-8f129e1688ce", 100, 100), image: photo("photo-1531123897727-8f129e1688ce"), caption: "Sol e boas energias ☀️" },
        { name: "pedro", avatar: photo("photo-1500648767791-00dcc994a43e", 100, 100), image: photo("photo-1500648767791-00dcc994a43e"), caption: "Bora viver!" },
        { name: "bia.lima", avatar: photo("photo-1524504388940-b1c1722653e1", 100, 100), image: photo("photo-1524504388940-b1c1722653e1"), caption: "Momentos favoritos 💛" },
        { name: "rafael", avatar: photo("photo-1506794778202-cad84cf45f1d", 100, 100), image: photo("photo-1506794778202-cad84cf45f1d"), caption: "Na estrada 🌿" },
        { name: "luiza", avatar: photo("photo-1517841905240-472988babdf9", 100, 100), image: photo("photo-1517841905240-472988babdf9"), caption: "Pequenas alegrias" },
      ];

      const postsData = [
        {
          user: "marina.costa",
          location: "Rio de Janeiro, Brasil",
          avatar: photo("photo-1531123897727-8f129e1688ce", 100, 100),
          image: photo("photo-1470770841072-f978cf4d019e", 900, 900),
          caption: "Respirar fundo e apreciar o caminho. 🌿",
          likes: 1284,
          comments: ["Que lugar lindo!", "Precisava desse respiro 💚"],
          time: "HÁ 2 HORAS",
        },
        {
          user: "pedro.alves",
          location: "São Paulo, Brasil",
          avatar: photo("photo-1500648767791-00dcc994a43e", 100, 100),
          image: photo("photo-1490730141103-6cac27aaab94", 900, 900),
          caption: "Um café, um livro e zero pressa. ☕📖",
          likes: 856,
          comments: ["Meu programa favorito!", "Onde fica esse café?"],
          time: "HÁ 4 HORAS",
        },
        {
          user: "bia.lima",
          location: "Parque das Flores",
          avatar: photo("photo-1524504388940-b1c1722653e1", 100, 100),
          image: photo("photo-1490750967868-88aa4486c946", 900, 900),
          caption: "Flores para lembrar que tudo tem seu tempo. 🌷",
          likes: 2301,
          comments: ["Que mensagem linda 💐"],
          time: "HÁ 1 DIA",
        },
      ];

      const suggestionsData = [
        { name: "ana.souza", detail: "Seguido(a) por marina.costa", avatar: photo("photo-1544005313-94ddf0286df2", 100, 100) },
        { name: "gui.martins", detail: "Sugestão para você", avatar: photo("photo-1506794778202-cad84cf45f1d", 100, 100) },
        { name: "luiza.freitas", detail: "Seguido(a) por bia.lima", avatar: photo("photo-1517841905240-472988babdf9", 100, 100) },
        { name: "rafael.melo", detail: "Sugestão para você", avatar: photo("photo-1501196354995-cbb51c65aaea", 100, 100) },
      ];

      const stories = document.querySelector("#stories");
      const posts = document.querySelector("#posts");
      const suggestions = document.querySelector("#suggestions");
      const createModal = document.querySelector("#create-modal");
      const storyModal = document.querySelector("#story-modal");
      const imageFile = document.querySelector("#image-file");
      const imagePreview = document.querySelector("#image-preview");
      const uploadHint = document.querySelector("#upload-hint");
      const publishButton = document.querySelector("#publish-button");
      const toast = document.querySelector("#toast");
      let selectedImage = "";
      let toastTimer;

      function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, (char) => ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char]);
      }

      function renderStories() {
        stories.innerHTML = storiesData.map((story, index) => `
          <button class="story" type="button" data-story="${index}" aria-label="Ver story de ${escapeHtml(story.name)}">
            <span class="story-ring"><img src="${story.avatar}" alt="" /></span>
            <span class="story-name">${escapeHtml(story.name)}</span>
          </button>
        `).join("");
      }

      function renderSuggestions() {
        suggestions.innerHTML = suggestionsData.map((person) => `
          <div class="suggestion-row">
            <div class="user">
              <img class="avatar" src="${person.avatar}" alt="" />
              <div>
                <div class="user-name">${escapeHtml(person.name)}</div>
                <div class="muted">${escapeHtml(person.detail)}</div>
              </div>
            </div>
            <button class="text-button" type="button" data-follow="${escapeHtml(person.name)}">Seguir</button>
          </div>
        `).join("");
      }

      function renderPosts(filter = "") {
        const query = filter.trim().toLocaleLowerCase("pt-BR");
        const visiblePosts = postsData.filter((post) =>
          `${post.user} ${post.caption} ${post.location}`.toLocaleLowerCase("pt-BR").includes(query),
        );

        posts.innerHTML = visiblePosts.length ? visiblePosts.map((post) => {
          const index = postsData.indexOf(post);
          return `
            <article class="post" data-post="${index}">
              <header class="post-header">
                <div class="user">
                  <img class="avatar" src="${post.avatar}" alt="" />
                  <div>
                    <div class="user-name">${escapeHtml(post.user)}</div>
                    ${post.location ? `<div class="location">${escapeHtml(post.location)}</div>` : ""}
                  </div>
                </div>
                <button class="icon-button" type="button" data-nav="Mais opções" aria-label="Mais opções">···</button>
              </header>
              <img class="post-image" src="${post.image}" alt="Publicação de ${escapeHtml(post.user)}" />
              <div class="post-content">
                <div class="post-tools">
                  <div class="post-actions">
                    <button class="icon-button like-button ${post.liked ? "active" : ""}" type="button" data-like aria-label="${post.liked ? "Descurtir" : "Curtir"}" aria-pressed="${Boolean(post.liked)}">${post.liked ? "♥" : "♡"}</button>
                    <button class="icon-button" type="button" data-focus-comment aria-label="Comentar">◯</button>
                    <button class="icon-button" type="button" data-nav="Compartilhar" aria-label="Compartilhar">➤</button>
                  </div>
                  <button class="icon-button ${post.saved ? "active" : ""}" type="button" data-save aria-label="${post.saved ? "Remover dos salvos" : "Salvar publicação"}" aria-pressed="${Boolean(post.saved)}">${post.saved ? "▣" : "▢"}</button>
                </div>
                <p class="likes">${post.likes.toLocaleString("pt-BR")} curtidas</p>
                <p class="caption"><strong>${escapeHtml(post.user)}</strong>${escapeHtml(post.caption)}</p>
                <div class="comments-list">
                  ${post.comments.map((comment) => `<p class="comment-line"><strong>amigo${index + 1}</strong>${escapeHtml(comment)}</p>`).join("")}
                </div>
                <p class="post-time">${escapeHtml(post.time)}</p>
                <form class="comment-form">
                  <input class="comment-input" name="comment" maxlength="180" placeholder="Adicione um comentário..." aria-label="Adicionar comentário" />
                  <button class="text-button" type="submit" disabled>Publicar</button>
                </form>
              </div>
            </article>
          `;
        }).join("") : `<p style="padding:24px;text-align:center;color:#737373">Nenhuma publicação encontrada.</p>`;
      }

      function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
      }

      function openModal(modal) {
        modal.classList.add("open");
        document.body.style.overflow = "hidden";
      }

      function closeModal(modal) {
        modal.classList.remove("open");
        if (!document.querySelector(".modal.open")) document.body.style.overflow = "";
      }

      renderStories();
      renderSuggestions();
      renderPosts();

      document.querySelector("#search").addEventListener("input", (event) => {
        renderPosts(event.currentTarget.value);
      });

      document.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;

        const storyButton = target.closest("[data-story]");
        if (storyButton) {
          const story = storiesData[Number(storyButton.getAttribute("data-story"))];
          document.querySelector("#story-image").src = story.image;
          document.querySelector("#story-image").alt = `Story de ${story.name}`;
          document.querySelector("#story-caption").textContent = story.caption;
          openModal(storyModal);
          return;
        }

        if (target.closest("[data-create]")) {
          openModal(createModal);
          return;
        }

        if (target.closest("[data-close]") || target === createModal || target === storyModal) {
          closeModal(target.closest(".modal") || target);
          return;
        }

        const likeButton = target.closest("[data-like]");
        if (likeButton) {
          const post = postsData[Number(likeButton.closest("[data-post]").dataset.post)];
          post.liked = !post.liked;
          post.likes += post.liked ? 1 : -1;
          renderPosts(document.querySelector("#search").value);
          return;
        }

        const saveButton = target.closest("[data-save]");
        if (saveButton) {
          const post = postsData[Number(saveButton.closest("[data-post]").dataset.post)];
          post.saved = !post.saved;
          renderPosts(document.querySelector("#search").value);
          showToast(post.saved ? "Publicação salva." : "Publicação removida dos salvos.");
          return;
        }

        const followButton = target.closest("[data-follow]");
        if (followButton) {
          const following = followButton.textContent === "Seguindo";
          followButton.textContent = following ? "Seguir" : "Seguindo";
          showToast(following ? "Você deixou de seguir esse perfil." : "Agora você está seguindo esse perfil.");
          return;
        }

        const commentFocus = target.closest("[data-focus-comment]");
        if (commentFocus) {
          commentFocus.closest(".post").querySelector(".comment-input").focus();
          return;
        }

        const navButton = target.closest("[data-nav]");
        if (navButton) {
          const destination = navButton.getAttribute("data-nav");
          if (destination === "Buscar") {
            document.querySelector("#search").focus();
          } else if (destination === "Início") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            showToast(`${destination}: recurso demonstrativo.`);
          }
        }
      });

      document.addEventListener("input", (event) => {
        if (event.target.matches(".comment-input")) {
          event.target.nextElementSibling.disabled = !event.target.value.trim();
        }
      });

      document.addEventListener("submit", (event) => {
        if (!event.target.matches(".comment-form")) return;
        event.preventDefault();
        const form = event.target;
        const comment = new FormData(form).get("comment").toString().trim();
        if (!comment) return;
        const post = postsData[Number(form.closest("[data-post]").dataset.post)];
        post.comments.push(comment);
        renderPosts(document.querySelector("#search").value);
        showToast("Comentário publicado.");
      });

      imageFile.addEventListener("change", () => {
        const file = imageFile.files && imageFile.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
          imageFile.value = "";
          showToast("Escolha um arquivo de imagem.");
          return;
        }
        if (selectedImage) URL.revokeObjectURL(selectedImage);
        selectedImage = URL.createObjectURL(file);
        imagePreview.src = selectedImage;
        imagePreview.hidden = false;
        uploadHint.hidden = true;
        publishButton.disabled = false;
      });

      document.querySelector("#create-form").addEventListener("submit", (event) => {
        event.preventDefault();
        if (!selectedImage) return;
        postsData.unshift({
          user: "seu_perfil",
          location: "",
          avatar: photo("photo-1534528741775-53994a69daeb", 100, 100),
          image: selectedImage,
          caption: document.querySelector("#new-caption").value.trim(),
          likes: 0,
          comments: [],
          time: "AGORA",
        });
        document.querySelector("#search").value = "";
        renderPosts();
        closeModal(createModal);
        event.currentTarget.reset();
        imagePreview.hidden = true;
        imagePreview.removeAttribute("src");
        uploadHint.hidden = false;
        publishButton.disabled = true;
        selectedImage = "";
        window.scrollTo({ top: 0, behavior: "smooth" });
        showToast("Sua publicação foi compartilhada.");
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          document.querySelectorAll(".modal.open").forEach(closeModal);
        }
      });
