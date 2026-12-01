function addPost() {
        const input = document.getElementById("postText");
            const feed = document.getElementById("feed");

                if (input.value.trim() === "") {
                        alert("Digite alguma coisa!");
                                return;
                                    }

                                        const post = document.createElement("article");
                                            post.className = "post";

                                                post.innerHTML = `
                                                        <h3>@ye_fan</h3>
                                                                <p>${escapeHTML(input.value)}</p>
                                                                        <div class="actions">
                                                                                    <button onclick="likePost(this)">
                                                                                                    ♡ Curtir <span>0</span>
                                                                                                                </button>
                                                                                                                            <button onclick="commentPost(this)">
                                                                                                                                            💬 Comentar
                                                                                                                                                        </button>
                                                                                                                                                                </div>
                                                                                                                                                                    `;

                                                                                                                                                                        feed.prepend(post);
                                                                                                                                                                            input.value = "";
                                                                                                                                                                            }

                                                                                                                                                                            function escapeHTML(text) {
                                                                                                                                                                                const element = document.createElement("div");
                                                                                                                                                                                    element.textContent = text;
                                                                                                                                                                                        return element.innerHTML;
                                                                                                                                                                                        }

                                                                                                                                                                                        function likePost(button) {
                                                                                                                                                                                            const count = button.querySelector("span");
                                                                                                                                                                                                count.textContent = Number(count.textContent) + 1;
                                                                                                                                                                                                    button.style.background = "#526f30";
                                                                                                                                                                                                    }

                                                                                                                                                                                                    function commentPost(button) {
                                                                                                                                                                                                        const comment = prompt("Digite seu comentário:");

                                                                                                                                                                                                            if (comment && comment.trim() !== "") {
                                                                                                                                                                                                                    const post = button.closest(".post");

                                                                                                                                                                                                                            const newComment = document.createElement("p");
                                                                                                                                                                                                                                    newComment.textContent = "💬 " + comment;

                                                                                                                                                                                                                                            post.appendChild(newComment);
                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                }
}