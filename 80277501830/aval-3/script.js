
function like(button) {
  const post = button.closest(".post");
    const likes = post.querySelector(".likes");

      let count = Number(likes.dataset.count || 0);
        const liked = button.dataset.liked === "true";

          count = liked ? count - 1 : count + 1;

            button.dataset.liked = !liked;
              button.innerHTML = liked ? "♡" : "❤️";
                button.style.color = liked ? "black" : "red";

                  likes.dataset.count = count;
                    likes.innerText = count + " curtidas";
                    }

                    function comment() {
                      const message = prompt("Escreva seu comentário:");

                        if (message) {
                            alert("Comentário enviado: " + message);
                              }
                              }

                              function newPost() {
                                const caption = prompt("Escreva sua publicação:");

                                  if (caption) {
                                      alert("Publicação criada: " + caption);
                                        }
                                        }
                                        