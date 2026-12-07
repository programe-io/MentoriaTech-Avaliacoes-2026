// CURTIR PUBLICAÇÃO

function like(button) {
    button.classList.toggle("liked");

    if (button.classList.contains("liked")) {
        button.innerHTML = "♥";
    } else {
        button.innerHTML = "♡";
    }
}

// MOSTRAR CAMPO DE COMENTÁRIO

function showComment(button) {
    const post = button.closest(".post");
    const area = post.querySelector(".comment-area");

    area.style.display =
        area.style.display === "block" ? "none" : "block";
}

// ENVIAR COMENTÁRIO

function sendComment(button) {
    const area = button.closest(".comment-area");
    const input = area.querySelector("input");
    const post = button.closest(".post");

    if (input.value.trim() !== "") {
        const comment = document.createElement("p");

        comment.style.padding = "8px 13px";
        comment.style.fontSize = "13px";
        comment.textContent = "Você: " + input.value;

        post.insertBefore(comment, area);
        input.value = "";
    }
}

// COMPARTILHAR PUBLICAÇÃO

function sharePost() {
    if (navigator.share) {
        navigator.share({
            title: "Mini Feed",
            text: "Confira este Mini Feed!"
        });
    } else {
        alert("Compartilhamento não disponível neste navegador.");
    }
}