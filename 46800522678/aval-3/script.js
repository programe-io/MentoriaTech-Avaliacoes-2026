
// Sistema de curtidas
document.querySelectorAll(".post").forEach(post => {

    const likeButton = post.querySelector(".like");
        const likesText = post.querySelector(".likes");

            let liked = false;
                let likes = parseInt(likesText.textContent);

                    likeButton.addEventListener("click", () => {

                            liked = !liked;

                                    if (liked) {
                                                likes++;
                                                            likeButton.textContent = "♥";
                                                                        likeButton.classList.add("liked");
                                                                                } else {
                                                                                            likes--;
                                                                                                        likeButton.textContent = "♡";
                                                                                                                    likeButton.classList.remove("liked");
                                                                                                                            }

                                                                                                                                    likesText.textContent = likes + " curtidas";
                                                                                                                                        });

                                                                                                                                            // Sistema de comentários
                                                                                                                                                const form = post.querySelector(".comment-form");
                                                                                                                                                    const input = form.querySelector("input");
                                                                                                                                                        const comments = post.querySelector(".comments");

                                                                                                                                                            form.addEventListener("submit", event => {
                                                                                                                                                                    event.preventDefault();

                                                                                                                                                                            const message = input.value.trim();

                                                                                                                                                                                    if (!message) return;

                                                                                                                                                                                            const comment = document.createElement("p");
                                                                                                                                                                                                    const username = document.createElement("strong");

                                                                                                                                                                                                            username.textContent = "meu_perfil ";
                                                                                                                                                                                                                    comment.appendChild(username);
                                                                                                                                                                                                                            comment.appendChild(document.createTextNode(message));

                                                                                                                                                                                                                                    comments.appendChild(comment);

                                                                                                                                                                                                                                            input.value = "";
                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                