
// FUNÇÃO DE CURTIR PUBLICAÇÃO
function toggleLike(icon, id) {
  const likes = document.getElementById(id);

    let count = Number(likes.dataset.count);

      if (icon.classList.contains("liked")) {
          icon.classList.remove("liked");
              icon.classList.replace("bxs-heart", "bx-heart");

                  count--;
                    } else {
                        icon.classList.add("liked");
                            icon.classList.replace("bx-heart", "bxs-heart");

                                count++;
                                  }

                                    likes.dataset.count = count;
                                      likes.textContent =
                                          count.toLocaleString("pt-BR") + " curtidas";
                                          }

                                          // FUNÇÃO DE SALVAR PUBLICAÇÃO
                                          function toggleBookmark(icon) {
                                            if (icon.classList.contains("saved")) {
                                                icon.classList.remove("saved");
                                                    icon.classList.replace("bxs-bookmark", "bx-bookmark");
                                                      } else {
                                                          icon.classList.add("saved");
                                                              icon.classList.replace("bx-bookmark", "bxs-bookmark");
                                                                }
                                                                }

                                                                // FUNÇÃO DE SEGUIR USUÁRIO
                                                                function toggleFollow(button) {
                                                                  if (button.textContent.trim() === "Seguir") {
                                                                      button.textContent = "Seguindo";
                                                                          button.style.color = "gray";
                                                                            } else {
                                                                                button.textContent = "Seguir";
                                                                                    button.style.color = "#3b82f6";
                                                                                      }
                                                                                      }
                                                                                      8