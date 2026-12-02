
// BOTÃO CURTIR
const likes = document.querySelectorAll(".like");

likes.forEach(button => {
    button.addEventListener("click", () => {
        if (button.classList.contains("curtido")) {
            button.classList.remove("curtido");
            button.innerHTML = "🤍 Curtir";
        } else {
            button.classList.add("curtido");
            button.innerHTML = "❤️ Curtido";
        }
    });
});

// BOTÃO SEGUIR
const follow = document.querySelector(".follow");

follow.addEventListener("click", () => {
    if (follow.innerText === "Seguir") {
        follow.innerText = "Seguindo ✓";
    } else {
        follow.innerText = "Seguir";
    }
});

// COMENTÁRIOS
const comments = document.querySelectorAll(".comment");

comments.forEach(button => {
    button.addEventListener("click", () => {
        const comment = prompt("Digite seu comentário:");

        if (comment && comment.trim() !== "") {
            alert("Comentário publicado: " + comment);
        }
    });
});

// COMPARTILHAR
const shares = document.querySelectorAll(".share");

shares.forEach(button => {
    button.addEventListener("click", () => {
        alert("Publicação compartilhada! 🏎️🔥");
    });
});

// MENSAGEM NO CONSOLE
console.log("Bem-vindo ao Fast & Furious Mini Feed!");
