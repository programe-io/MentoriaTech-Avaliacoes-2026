const mainEl = document.querySelector(".main");
const newPostForm = document.querySelector(".new-post-form");
const newPostInput = document.querySelector(".new-post-input");

function inicializarPost(post) {
  const likeBtn = post.querySelector(".btn-like");
    const likeCountEl = post.querySelector(".like-count");

      const commentToggleBtn = post.querySelector(".btn-comment-toggle");
        const commentCountEl = post.querySelector(".comment-count");
          const commentsSection = post.querySelector(".comments-section");
            const commentsList = post.querySelector(".comments-list");
              const commentForm = post.querySelector(".comment-form");
                const commentInput = post.querySelector(".comment-input");

                  let likes = Number(post.dataset.likes) || 0;
                    let liked = false;
                      let commentsCount = 0;

                        likeBtn.addEventListener("click", () => {
                            liked = !liked;
                                likes = liked ? likes + 1 : Math.max(0, likes - 1);

                                    likeCountEl.textContent = likes;
                                        likeBtn.classList.toggle("liked", liked);
                                            likeBtn.setAttribute("aria-pressed", String(liked));
                                              });

                                                commentToggleBtn.addEventListener("click", () => {
                                                    const isHidden = commentsSection.hasAttribute("hidden");
                                                        if (isHidden) {
                                                              commentsSection.removeAttribute("hidden");
                                                                    commentToggleBtn.setAttribute("aria-expanded", "true");
                                                                          commentInput.focus();
                                                                              } else {
                                                                                    commentsSection.setAttribute("hidden", "");
                                                                                          commentToggleBtn.setAttribute("aria-expanded", "false");
                                                                                              }
                                                                                                });

                                                                                                  commentForm.addEventListener("submit", (event) => {
                                                                                                      event.preventDefault();

                                                                                                          const text = commentInput.value.trim();
                                                                                                              if (!text) return;

                                                                                                                  const li = document.createElement("li");
                                                                                                                      li.className = "comment-item";
                                                                                                                          li.textContent = text;
                                                                                                                              commentsList.appendChild(li);

                                                                                                                                  commentsCount += 1;
                                                                                                                                      commentCountEl.textContent = commentsCount;

                                                                                                                                          commentInput.value = "";
                                                                                                                                              commentInput.focus();
                                                                                                                                                });
                                                                                                                                                }

                                                                                                                                                function criarPost(autor, inicial, tempo, texto) {
                                                                                                                                                  const article = document.createElement("article");
                                                                                                                                                    article.className = "post card";
                                                                                                                                                      article.dataset.likes = "0";

                                                                                                                                                        const postHeader = document.createElement("div");
                                                                                                                                                          postHeader.className = "post-header";

                                                                                                                                                            const avatar = document.createElement("div");
                                                                                                                                                              avatar.className = "avatar";
                                                                                                                                                                avatar.setAttribute("aria-hidden", "true");
                                                                                                                                                                  avatar.textContent = inicial;

                                                                                                                                                                    const userInfo = document.createElement("div");
                                                                                                                                                                      userInfo.className = "user-info";

                                                                                                                                                                        const strong = document.createElement("strong");
                                                                                                                                                                          strong.textContent = autor;

                                                                                                                                                                            const span = document.createElement("span");
                                                                                                                                                                              span.textContent = tempo;

                                                                                                                                                                                userInfo.append(strong, span);
                                                                                                                                                                                  postHeader.append(avatar, userInfo);

                                                                                                                                                                                    const postText = document.createElement("div");
                                                                                                                                                                                      postText.className = "post-text";

                                                                                                                                                                                        const p = document.createElement("p");
                                                                                                                                                                                          p.textContent = texto;
                                                                                                                                                                                            postText.appendChild(p);

                                                                                                                                                                                              const postActions = document.createElement("div");
                                                                                                                                                                                                postActions.className = "post-actions";

                                                                                                                                                                                                  const likeBtn = document.createElement("button");
                                                                                                                                                                                                    likeBtn.type = "button";
                                                                                                                                                                                                      likeBtn.className = "btn-action btn-like";
                                                                                                                                                                                                        likeBtn.setAttribute("aria-pressed", "false");
                                                                                                                                                                                                          likeBtn.innerHTML = 'Curtir (<span class="like-count">0</span>)';

                                                                                                                                                                                                            const commentToggleBtn = document.createElement("button");
                                                                                                                                                                                                              commentToggleBtn.type = "button";
                                                                                                                                                                                                                commentToggleBtn.className = "btn-action btn-comment-toggle";
                                                                                                                                                                                                                  commentToggleBtn.setAttribute("aria-expanded", "false");
                                                                                                                                                                                                                    commentToggleBtn.innerHTML = 'Comentar (<span class="comment-count">0</span>)';

                                                                                                                                                                                                                      postActions.append(likeBtn, commentToggleBtn);

                                                                                                                                                                                                                        const commentsSection = document.createElement("div");
                                                                                                                                                                                                                          commentsSection.className = "comments-section";
                                                                                                                                                                                                                            commentsSection.setAttribute("hidden", "");

                                                                                                                                                                                                                              const commentsList = document.createElement("ul");
                                                                                                                                                                                                                                commentsList.className = "comments-list";

                                                                                                                                                                                                                                  const commentForm = document.createElement("form");
                                                                                                                                                                                                                                    commentForm.className = "comment-form";

                                                                                                                                                                                                                                      const commentInput = document.createElement("input");
                                                                                                                                                                                                                                        commentInput.type = "text";
                                                                                                                                                                                                                                          commentInput.className = "comment-input";
                                                                                                                                                                                                                                            commentInput.placeholder = "Escreve um comentário...";
                                                                                                                                                                                                                                              commentInput.setAttribute("aria-label", "Escreve um comentário");
                                                                                                                                                                                                                                                commentInput.required = true;

                                                                                                                                                                                                                                                  const submitBtn = document.createElement("button");
                                                                                                                                                                                                                                                    submitBtn.type = "submit";
                                                                                                                                                                                                                                                      submitBtn.className = "btn-comment-submit";
                                                                                                                                                                                                                                                        submitBtn.textContent = "Enviar";

                                                                                                                                                                                                                                                          commentForm.append(commentInput, submitBtn);
                                                                                                                                                                                                                                                            commentsSection.append(commentsList, commentForm);

                                                                                                                                                                                                                                                              article.append(postHeader, postText, postActions, commentsSection);

                                                                                                                                                                                                                                                                inicializarPost(article);
                                                                                                                                                                                                                                                                  return article;
                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                  document.querySelectorAll(".post").forEach(inicializarPost);

                                                                                                                                                                                                                                                                  if (newPostForm && newPostInput && mainEl) {
                                                                                                                                                                                                                                                                    newPostForm.addEventListener("submit", (event) => {
                                                                                                                                                                                                                                                                        event.preventDefault();

                                                                                                                                                                                                                                                                            const texto = newPostInput.value.trim();
                                                                                                                                                                                                                                                                                if (!texto) return;

                                                                                                                                                                                                                                                                                    const novoArtigo = criarPost("Kauê", "K", "agora mesmo", texto);
                                                                                                                                                                                                                                                                                        newPostForm.closest(".new-post").insertAdjacentElement("afterend", novoArtigo);

                                                                                                                                                                                                                                                                                            newPostInput.value = "";
                                                                                                                                                                                                                                                                                                newPostInput.focus();
                                                                                                                                                                                                                                                                                                  });
                                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                                  