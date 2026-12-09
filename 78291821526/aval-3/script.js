
document.querySelectorAll(".post").forEach(post => {
  const button = post.querySelector(".like");
    const count = post.querySelector(".count");

      button.addEventListener("click", () => {
          const liked = button.classList.toggle("liked");

              button.textContent = liked ? "♥" : "♡";

                  count.textContent =
                        Number(count.textContent) + (liked ? 1 : -1);
                          });

                            const publish = post.querySelector(".publish");
                              const input = post.querySelector(".comment input");
                                const comments = post.querySelector(".comments");

                                  publish.addEventListener("click", () => {
                                      const text = input.value.trim();

                                          if (!text) return;

                                              const p = document.createElement("p");
                                                  const strong = document.createElement("b");

                                                      strong.textContent = "Você: ";
                                                          p.append(strong, document.createTextNode(text));

                                                              comments.appendChild(p);
                                                                  input.value = "";
                                                                    });
                                                                    });
                                                                    