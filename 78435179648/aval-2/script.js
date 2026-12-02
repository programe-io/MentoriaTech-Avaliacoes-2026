function likePost(button) {
        let counter = button.querySelector("span");
            let likes = Number(counter.textContent);

                if (button.classList.contains("liked")) {
                        likes--;
                                button.classList.remove("liked");
                                        button.style.color = "";
                                            } else {
                                                    likes++;
                                                            button.classList.add("liked");
                                                                    button.style.color = "#e6a95c";
                                                                        }

                                                                            counter.textContent = likes;
                                                                            }

                                                                            function commentPost(button) {
                                                                                let comment = prompt("Digite seu comentário:");

                                                                                    if (comment && comment.trim() !== "") {
                                                                                            let comments = button.parentElement.querySelector(".comments");

                                                                                                    let newComment = document.createElement("div");
                                                                                                            newComment.className = "comment";
                                                                                                                    newComment.textContent = "💬 " + comment;

                                                                                                                            comments.appendChild(newComment);
                                                                                                                                }
                                                                                                                                }

                                                                                                                                function addPost() {
                                                                                                                                    let text = document.getElementById("postText");
                                                                                                                                        let feed = document.getElementById("feed");

                                                                                                                                            if (text.value.trim() === "") {
                                                                                                                                                    alert("Escreva alguma coisa antes de publicar!");
                                                                                                                                                            return;
                                                                                                                                                                }

                                                                                                                                                                    let post = document.createElement("article");
                                                                                                                                                                        post.className = "post";

                                                                                                                                                                            post.innerHTML = `
                                                                                                                                                                                    <h3>@you</h3>
                                                                                                                                                                                            <p></p>
                                                                                                                                                                                                    <button class="like" onclick="likePost(this)">
                                                                                                                                                                                                                ♡ Curtir <span>0</span>
                                                                                                                                                                                                                        </button>
                                                                                                                                                                                                                                <button onclick="commentPost(this)">💬 Comentar</button>
                                                                                                                                                                                                                                        <div class="comments"></div>
                                                                                                                                                                                                                                            `;

                                                                                                                                                                                                                                                post.querySelector("p").textContent = text.value;

                                                                                                                                                                                                                                                    feed.prepend(post);

                                                                                                                                                                                                                                                        text.value = "";
                                                                                                                                                                                                                                                        }
}