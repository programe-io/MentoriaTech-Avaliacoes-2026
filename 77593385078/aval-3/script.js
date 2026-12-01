
/* ===== CURTIR PUBLICAÇÕES ===== */
document.querySelectorAll(".post-actions button:first-child").forEach(botao => {
    botao.addEventListener("click", function () {

        const post = this.closest(".post");
        const likes = post.querySelector(".likes strong");

        let quantidade = parseInt(likes.textContent.replace(/\D/g, ""));

        if (this.classList.contains("curtido")) {
            quantidade--;
            this.classList.remove("curtido");
            this.textContent = "❤️";
        } else {
            quantidade++;
            this.classList.add("curtido");
            this.textContent = "❤️";
        }

        likes.textContent = quantidade.toLocaleString("pt-BR") + " curtidas";
    });
});

/* ===== COMENTÁRIOS ===== */
document.querySelectorAll(".comment-box button").forEach(botao => {
    botao.addEventListener("click", function () {

        const post = this.closest(".post");
        const input = post.querySelector(".comment-box input");
        const texto = input.value.trim();

        if (texto === "") {
            alert("Digite um comentário!");
            return;
        }

        const comentario = document.createElement("p");

        comentario.innerHTML = "<strong>Você:</strong> ";

        const textoComentario = document.createElement("span");
        textoComentario.textContent = texto;

        comentario.appendChild(textoComentario);

        post.insertBefore(comentario, post.querySelector(".comment-box"));

        input.value = "";
    });
});

/* ===== SEGUIR PESSOAS ===== */
document.querySelectorAll(".suggestion button").forEach(botao => {
    botao.addEventListener("click", function () {

        if (this.textContent === "Seguir") {
            this.textContent = "Seguindo";
            this.style.color = "#262626";
        } else {
            this.textContent = "Seguir";
            this.style.color = "#0095f6";
        }
    });
});

/* ===== SALVAR PUBLICAÇÃO ===== */
document.querySelectorAll(".post-actions .save").forEach(botao => {
    botao.addEventListener("click", function () {

        if (this.classList.contains("salvo")) {
            this.classList.remove("salvo");
            this.textContent = "🔖";
        } else {
            this.classList.add("salvo");
            this.textContent = "📌";
        }
    });
});

/* ===== ENTER PARA COMENTAR ===== */
document.querySelectorAll(".comment-box input").forEach(input => {
    input.addEventListener("keydown", function (evento) {

        if (evento.key === "Enter") {
            this.parentElement.querySelector("button").click();
        }
    });
});

console.log("Instagram Clone funcionando! 📸");
