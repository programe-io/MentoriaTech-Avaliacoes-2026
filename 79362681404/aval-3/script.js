
document.addEventListener("DOMContentLoaded", () => {

    // CURTIDAS
    document.querySelectorAll(".like").forEach(botao => {

        botao.addEventListener("click", () => {

            const post = botao.closest(".post");
            const contador = post.querySelector(".likes");

            let quantidade = Number(
                contador.textContent.replace(/\./g, "")
            );

            if (botao.classList.contains("active")) {

                botao.classList.remove("active", "bxs-heart");
                botao.classList.add("bx-heart");

                quantidade--;

            } else {

                botao.classList.add("active", "bxs-heart");
                botao.classList.remove("bx-heart");

                quantidade++;

            }

            contador.textContent =
                quantidade.toLocaleString("pt-BR");

        });

    });


    // COMENTÁRIOS
    document.querySelectorAll(".publish-comment").forEach(botao => {

        botao.addEventListener("click", () => {

            const post = botao.closest(".post");
            const input = post.querySelector("input");
            const lista = post.querySelector(".comments-list");

            const texto = input.value.trim();

            if (texto === "") {
                return;
            }

            const comentario = document.createElement("p");
            const usuario = document.createElement("strong");
            const conteudo = document.createElement("span");

            usuario.textContent = "seu_usuario ";
            conteudo.textContent = texto;

            comentario.appendChild(usuario);
            comentario.appendChild(conteudo);

            lista.appendChild(comentario);

            input.value = "";

        });

    });


    // COMENTAR PELO BOTÃO DO BALÃO
    document.querySelectorAll(".comment").forEach(botao => {

        botao.addEventListener("click", () => {

            const post = botao.closest(".post");
            const input = post.querySelector("input");

            input.focus();

        });

    });


    // SALVAR PUBLICAÇÃO
    document.querySelectorAll(".bookmark").forEach(botao => {

        botao.addEventListener("click", () => {

            if (botao.classList.contains("bxs-bookmark")) {

                botao.classList.remove("bxs-bookmark");
                botao.classList.add("bx-bookmark");

            } else {

                botao.classList.remove("bx-bookmark");
                botao.classList.add("bxs-bookmark");

            }

        });

    });


    // SEGUIR USUÁRIOS
    document.querySelectorAll(".follow").forEach(botao => {

        botao.addEventListener("click", () => {

            if (botao.textContent === "Seguir") {

                botao.textContent = "Seguindo";
                botao.classList.add("following");

            } else {

                botao.textContent = "Seguir";
                botao.classList.remove("following");

            }

        });

    });


    // MOSTRAR COMENTÁRIOS
    document.querySelectorAll(".view-comments").forEach(botao => {

        botao.addEventListener("click", () => {

            const lista = botao.nextElementSibling;

            if (lista.style.display === "none") {

                lista.style.display = "block";

            } else {

                lista.style.display = "none";

            }

        });

    });


    // CRIAR PUBLICAÇÃO (DEMONSTRAÇÃO)
    document.getElementById("newPost").addEventListener("click", event => {

        event.preventDefault();

        const imagem = prompt("Cole o endereço de uma imagem:");

        if (!imagem || !imagem.trim()) {
            return;
        }

        const post = document.createElement("article");

        post.className = "post";

        const cabecalho = document.createElement("div");
        cabecalho.className = "post-header";

        const foto = document.createElement("img");
        foto.src = "https://i.pravatar.cc/150?img=12";
        foto.className = "user-photo";

        const usuario = document.createElement("div");
        usuario.className = "post-user";

        const nome = document.createElement("strong");
        nome.textContent = "seu_usuario";

        const local = document.createElement("span");
        local.textContent = "Nova publicação";

        usuario.append(nome, local);

        cabecalho.append(foto, usuario);

        const imagemPost = document.createElement("img");
        imagemPost.src = imagem;
        imagemPost.className = "post-image";

        imagemPost.onerror = () => {
            alert("Não foi possível carregar essa imagem.");
            post.remove();
        };

        const info = document.createElement("div");
        info.className = "post-info";
        info.innerHTML = "<strong><span class='likes'>0</span> curtidas</strong>";

        post.append(cabecalho, imagemPost, info);

        document.querySelector(".feed").prepend(post);

    });

});
