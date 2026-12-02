const likeButtons = document.querySelectorAll(".like");

likeButtons.forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {
            button.innerHTML = "❤️";
        } else {
            button.innerHTML = "🤍";
        }
    });
});

// BOTÃO SEGUIR
const followButtons = document.querySelectorAll(".follow");

followButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (button.innerText === "Seguir") {
            button.innerText = "Seguindo";
            button.style.color = "#e945a5";
        } else {
            button.innerText = "Seguir";
            button.style.color = "white";
        }
    });
});

// COMENTÁRIOS
const commentButtons = document.querySelectorAll(".comment");

commentButtons.forEach(button => {
    button.addEventListener("click", () => {
        const comment = prompt("Digite seu comentário:");

        if (comment && comment.trim() !== "") {
            alert("Comentário publicado: " + comment);
        }
    });
});

// COMPARTILHAR PUBLICAÇÃO
const shareButtons = document.querySelectorAll(".share");

shareButtons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Você compartilhou uma publicação musical! 🎵");
    });
});

// BUSCAR MÚSICAS
const search = document.querySelector("#search");

if (search) {
    search.addEventListener("input", () => {
        const value = search.value.toLowerCase();

        document.querySelectorAll(".post").forEach(post => {
            post.style.display = post.innerText
                .toLowerCase()
                .includes(value) ? "block" : "none";
        });
    });
}

// MENSAGEM DE BOAS-VINDAS
console.log("Bem-vindo ao Music Instagram! 🎶");