
// =====================================
// CURTIR E DESCURTIR POSTAGENS
// =====================================

const likeButtons = document.querySelectorAll(".like-button");

likeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const post = button.closest(".post");
        const likesText = post.querySelector(".likes");
        const icon = button.querySelector("i");

        let likes = parseInt(
            likesText.textContent.replace(/\D/g, "")
        );

        if (button.classList.contains("liked")) {

            button.classList.remove("liked");
            icon.classList.replace("bxs-heart", "bx-heart");

            likes--;

        } else {

            button.classList.add("liked");
            icon.classList.replace("bx-heart", "bxs-heart");

            likes++;

        }

        likesText.textContent = likes.toLocaleString("pt-BR") + " curtidas";

    });

});


// =====================================
// SALVAR POSTAGENS
// =====================================

const bookmarkButtons = document.querySelectorAll(".bookmark-button");

bookmarkButtons.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        button.classList.toggle("saved");

        if (button.classList.contains("saved")) {

            icon.classList.replace("bx-bookmark", "bxs-bookmark");

        } else {

            icon.classList.replace("bxs-bookmark", "bx-bookmark");

        }

    });

});


// =====================================
// COMENTÁRIOS
// =====================================

const commentButtons = document.querySelectorAll(".comment-button");

commentButtons.forEach(button => {

    button.addEventListener("click", () => {

        const post = button.closest(".post");

        const username = post.querySelector(".username").textContent;

        const comment = prompt("Digite seu comentário:");

        if (comment && comment.trim() !== "") {

            alert("Comentário enviado por você para a publicação de " + username + "!");

        }

    });

});


// =====================================
// VISUALIZAR TODOS OS COMENTÁRIOS
// =====================================

const viewCommentsButtons = document.querySelectorAll(".view-comments");

viewCommentsButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Área de comentários da publicação.");

    });

});


// =====================================
// SEGUIR E DEIXAR DE SEGUIR
// =====================================

const followButtons = document.querySelectorAll(".suggestion button");

followButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (button.textContent.trim() === "Seguir") {

            button.textContent = "Seguindo";

            button.style.color = "#8e8e8e";

        } else {

            button.textContent = "Seguir";

            button.style.color = "#0095f6";

        }

    });

});


// =====================================
// PESQUISAR POSTAGENS
// =====================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase();

    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {

        const content = post.textContent.toLowerCase();

        if (content.includes(searchValue)) {

            post.style.display = "block";

        } else {

            post.style.display = "none";

        }

    });

});


// =====================================
// MENU DE OPÇÕES DAS POSTAGENS
// =====================================

const optionsButtons = document.querySelectorAll(".options-button");

optionsButtons.forEach(button => {

    button.addEventListener("click", () => {

        const option = prompt(
            "Escolha uma opção:\n" +
            "1 - Compartilhar publicação\n" +
            "2 - Denunciar publicação\n" +
            "3 - Copiar link"
        );

        if (option === "1") {

            alert("Opção de compartilhamento selecionada!");

        } else if (option === "2") {

            alert("Opção de denúncia selecionada!");

        } else if (option === "3") {

            alert("Link da publicação copiado (simulação)!");

        }

    });

});


// =====================================
// MENU MOBILE
// =====================================

const menuMobile = document.getElementById("menuMobile");

menuMobile.addEventListener("click", () => {

    alert("Menu de navegação selecionado!");

});


// =====================================
// NAVEGAÇÃO INFERIOR
// =====================================

const bottomButtons = document.querySelectorAll(".bottom-nav button");

bottomButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        const sections = [
            "Página inicial",
            "Pesquisar",
            "Criar nova publicação",
            "Curtidas",
            "Perfil"
        ];

        alert("Você selecionou: " + sections[index]);

    });

});


// =====================================
// NAVEGAÇÃO DESKTOP
// =====================================

const desktopButtons = document.querySelectorAll(".desktop-nav button");

desktopButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        const sections = [
            "Página inicial",
            "Mensagens",
            "Nova publicação",
            "Explorar",
            "Curtidas"
        ];

        alert("Você selecionou: " + sections[index]);

    });

});


// =====================================
// BOTÃO TROCAR PERFIL
// =====================================

const changeProfileButton = document.querySelector(".sidebar-profile button");

changeProfileButton.addEventListener("click", () => {

    alert("Funcionalidade de troca de perfil selecionada!");

});


// =====================================
// BOTÃO VER TUDO
// =====================================

const seeAllButton = document.querySelector(".suggestions-header button");

seeAllButton.addEventListener("click", () => {

    alert("Exibindo todas as sugestões de usuários!");

});


// =====================================
// FINALIZAÇÃO
// =====================================

console.log("Instagram Clone carregado com sucesso!");
