
// Curtidas
document.querySelectorAll(".like-button").forEach((button) => {
  button.addEventListener("click", () => {
      const post = button.closest(".post-card");
          const count = post.querySelector(".like-count");

              const liked = button.classList.toggle("liked");

                  button.innerHTML = liked
                        ? '<i class="bx bxs-heart"></i>'
                              : '<i class="bx bx-heart"></i>';

                                  count.textContent =
                                        Number(count.textContent) + (liked ? 1 : -1);
                                          });
                                          });

                                          // Salvar publicações
                                          document.querySelectorAll(".save-button").forEach((button) => {
                                            button.addEventListener("click", () => {
                                                const saved = button.classList.toggle("saved");

                                                    button.innerHTML = saved
                                                          ? '<i class="bx bxs-bookmark"></i>'
                                                                : '<i class="bx bx-bookmark"></i>';
                                                                  });
                                                                  });

                                                                  // Comentários
                                                                  document.querySelectorAll(".comment-form").forEach((form) => {
                                                                    form.addEventListener("submit", (event) => {
                                                                        event.preventDefault();

                                                                            const input = form.querySelector(".comment-input");
                                                                                const value = input.value.trim();

                                                                                    if (!value) return;

                                                                                        const comment = document.createElement("p");
                                                                                            const strong = document.createElement("strong");

                                                                                                strong.textContent = "ronivon ";
                                                                                                    comment.append(strong, document.createTextNode(value));

                                                                                                        form.nextElementSibling.appendChild(comment);

                                                                                                            input.value = "";
                                                                                                              });
                                                                                                              });

                                                                                                              // Stories
                                                                                                              const storyModal = document.getElementById("storyModal");

                                                                                                              document.querySelectorAll(".story-item").forEach((item) => {
                                                                                                                item.addEventListener("click", () => {
                                                                                                                    document.getElementById("storyTitle").textContent =
                                                                                                                          item.dataset.story;

                                                                                                                              storyModal.classList.remove("hidden");
                                                                                                                                });
                                                                                                                                });

                                                                                                                                document.getElementById("closeStory").addEventListener("click", () => {
                                                                                                                                  storyModal.classList.add("hidden");
                                                                                                                                  });

                                                                                                                                  // Nova publicação
                                                                                                                                  const postModal = document.getElementById("postModal");

                                                                                                                                  document.getElementById("newPostButton").addEventListener("click", () => {
                                                                                                                                    postModal.classList.remove("hidden");
                                                                                                                                    });

                                                                                                                                    document.getElementById("closePost").addEventListener("click", () => {
                                                                                                                                      postModal.classList.add("hidden");
                                                                                                                                      });

                                                                                                                                      document.getElementById("publishPost").addEventListener("click", () => {
                                                                                                                                        const caption = document.getElementById("postCaption").value.trim();

                                                                                                                                          if (!caption) {
                                                                                                                                              alert("Escreva uma legenda antes de publicar.");
                                                                                                                                                  return;
                                                                                                                                                    }

                                                                                                                                                      const article = document.createElement("article");

                                                                                                                                                        article.className = "post-card";
                                                                                                                                                          article.dataset.search = caption.toLowerCase();

                                                                                                                                                            const header = document.createElement("header");
                                                                                                                                                              header.className = "flex items-center gap-3 p-3";

                                                                                                                                                                const avatar = document.createElement("div");
                                                                                                                                                                  avatar.className = "mini-avatar";
                                                                                                                                                                    avatar.textContent = "R";

                                                                                                                                                                      const username = document.createElement("p");
                                                                                                                                                                        username.className = "text-sm font-semibold";
                                                                                                                                                                          username.textContent = "ronivon";

                                                                                                                                                                            header.append(avatar, username);

                                                                                                                                                                              const content = document.createElement("div");
                                                                                                                                                                                content.className = "p-3";

                                                                                                                                                                                  const text = document.createElement("p");
                                                                                                                                                                                    text.className = "text-sm";

                                                                                                                                                                                      const name = document.createElement("strong");
                                                                                                                                                                                        name.textContent = "ronivon ";

                                                                                                                                                                                          text.append(name, document.createTextNode(caption));
                                                                                                                                                                                            content.appendChild(text);

                                                                                                                                                                                              article.append(header, content);

                                                                                                                                                                                                document.getElementById("feed").prepend(article);

                                                                                                                                                                                                  document.getElementById("postCaption").value = "";
                                                                                                                                                                                                    postModal.classList.add("hidden");
                                                                                                                                                                                                    });

                                                                                                                                                                                                    // Seguir perfil
                                                                                                                                                                                                    document.getElementById("followButton").addEventListener("click", (event) => {
                                                                                                                                                                                                      const button = event.currentTarget;

                                                                                                                                                                                                        button.textContent =
                                                                                                                                                                                                            button.textContent === "Seguindo" ? "Seguir" : "Seguindo";
                                                                                                                                                                                                            });

                                                                                                                                                                                                            // Pesquisa
                                                                                                                                                                                                            document.getElementById("searchInput").addEventListener("input", (event) => {
                                                                                                                                                                                                              const term = event.target.value.toLowerCase().trim();

                                                                                                                                                                                                                document.querySelectorAll("#feed .post-card").forEach((post) => {
                                                                                                                                                                                                                    post.style.display =
                                                                                                                                                                                                                          post.dataset.search.includes(term) ? "" : "none";
                                                                                                                                                                                                                            });
                                                                                                                                                                                                                            });
                                                                                                                                                                                                                            