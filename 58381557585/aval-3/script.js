
document.querySelectorAll(".like").forEach(button => {
  button.addEventListener("click", () => {
      const active = button.classList.toggle("active");
          button.textContent = active ? "♥" : "♡";
              button.style.color = active ? "#0866d9" : "#555";
                });
                });

                document.querySelectorAll(".save").forEach(button => {
                  button.addEventListener("click", () => {
                      button.textContent =
                            button.textContent === "♧" ? "🔖" : "♧";
                              });
                              });

                              document.getElementById("newPost").addEventListener("click", () => {
                                const caption = prompt("O que você quer publicar?");
                                  if (!caption || !caption.trim()) return;

                                    const post = document.createElement("article");
                                      post.className = "post";

                                        const header = document.createElement("div");
                                          header.className = "post-header";

                                            const username = document.createElement("strong");
                                              username.textContent = "🔵 @voce";

                                                header.appendChild(username);

                                                  const content = document.createElement("p");
                                                    content.textContent = caption;

                                                      post.append(header, content);
                                                        document.getElementById("posts").prepend(post);
                                                        });

                                                        document.getElementById("search").addEventListener("input", event => {
                                                          const term = event.target.value.toLowerCase();

                                                            document.querySelectorAll(".post").forEach(post => {
                                                                post.style.display = post.textContent
                                                                      .toLowerCase().includes(term) ? "" : "none";
                                                                        });
                                                                        });
                                                                        