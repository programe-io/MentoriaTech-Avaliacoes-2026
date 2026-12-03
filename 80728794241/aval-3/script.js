```javascript
// ============================
// CURTIR POSTAGEM
// ============================

const likeButtons = document.querySelectorAll(".like-button");

likeButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        if (icon.classList.contains("bx-heart")) {

            icon.classList.remove("bx-heart");
            icon.classList.add("bxs-heart");

            icon.style.color = "red";

        } else {

            icon.classList.remove("bxs-heart");
            icon.classList.add("bx-heart");

            icon.style.color = "";

        }

    });

});


// ============================
// BOTÃO DE MENU
// ============================

const menuButton = document.querySelector("#menuButton");

menuButton.addEventListener("click", () => {

    alert("Menu aberto!");

});


// ============================
// PESQUISA
// ============================

const searchInput = document.querySelector("#searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", (event) => {

        const value = event.target.value.toLowerCase();

        console.log("Pesquisando:", value);

    });

}


// ============================
// BOTÕES DE COMENTÁRIOS
// ============================

const commentButtons = document.querySelectorAll(".comments");

commentButtons.forEach((button) => {

    button.addEventListener("click", () => {

        alert("Área de comentários");

    });

});


// ============================
// BOTÕES DE SEGUIR
// ============================

const followButtons = document.querySelectorAll(".suggestion button");

followButtons.forEach((button) => {

    button.addEventListener("click", () => {

        if (button.textContent.trim() === "Seguir") {

            button.textContent = "Seguindo";

        } else {

            button.textContent = "Seguir";

        }

    });

});
```