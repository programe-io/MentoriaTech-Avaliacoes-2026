
// Sistema de curtidas
document.querySelectorAll(".like").forEach(button => {
    button.addEventListener("click", () => {
            button.classList.toggle("active");

                    if (button.classList.contains("active")) {
                                button.innerHTML = "♥";
                                        } else {
                                                    button.innerHTML = "♡";
                                                            }
                                                                });
                                                                });

                                                                // Criar publicação
                                                                function createPost() {
                                                                    const legenda = prompt("Digite a legenda da publicação:");
                                                                        const imagem = prompt("Cole o link da imagem:");

                                                                            if (!legenda || !imagem) return;

                                                                                const post = document.createElement("article");
                                                                                    post.className = "post";

                                                                                        post.innerHTML = `
                                                                                                <div class="post-header">
                                                                                                            <img src="https://i.pravatar.cc/100?img=12">
                                                                                                                        <strong>seu_perfil</strong>
                                                                                                                                    <span>•••</span>
                                                                                                                                            </div>

                                                                                                                                                    <img class="post-image" src="${imagem}">

                                                                                                                                                            <div class="actions">
                                                                                                                                                                        <button class="like">♡</button>
                                                                                                                                                                                    <button>♧</button>
                                                                                                                                                                                                <button>➤</button>
                                                                                                                                                                                                            <button class="save">♧</button>
                                                                                                                                                                                                                    </div>

                                                                                                                                                                                                                            <p class="likes">0 curtidas</p>
                                                                                                                                                                                                                                    <p><strong>seu_perfil</strong> ${legenda}</p>
                                                                                                                                                                                                                                        `;

                                                                                                                                                                                                                                            document.getElementById("feed").prepend(post);

                                                                                                                                                                                                                                                const like = post.querySelector(".like");

                                                                                                                                                                                                                                                    like.addEventListener("click", () => {
                                                                                                                                                                                                                                                            like.classList.toggle("active");
                                                                                                                                                                                                                                                                    like.innerHTML = like.classList.contains("active") ? "♥" : "♡";
                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        // Comentários
                                                                                                                                                                                                                                                                        function comment() {
                                                                                                                                                                                                                                                                            const texto = prompt("Digite seu comentário:");

                                                                                                                                                                                                                                                                                if (texto) {
                                                                                                                                                                                                                                                                                        alert("Comentário enviado: " + texto);
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                            // Navegação
                                                                                                                                                                                                                                                                                            function home() {
                                                                                                                                                                                                                                                                                                window.scrollTo({top: 0, behavior: "smooth"});
                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                function search() {
                                                                                                                                                                                                                                                                                                    const pesquisa = prompt("O que deseja pesquisar?");
                                                                                                                                                                                                                                                                                                        if (pesquisa) alert("Pesquisando: " + pesquisa);
                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                        function profile() {
                                                                                                                                                                                                                                                                                                            alert("Perfil do usuário");
                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                            