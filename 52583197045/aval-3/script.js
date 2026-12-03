// Função de curtir publicação
const likeButtons = document.querySelectorAll(".like");

likeButtons.forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {
            button.innerHTML = "♥";
        } else {
            button.innerHTML = "♡";
        }
    });
});

// Função de comentários
const commentForms = document.querySelectorAll(".comment-form");

commentForms.forEach(form => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const input = form.querySelector("input");
        const comment = input.value.trim();

        if (comment !== "") {
            const commentElement = document.createElement("p");

            commentElement.innerHTML =
                `<strong>Você:</strong> ${escapeHTML(comment)}`;

            form.previousElementSibling.appendChild(commentElement);

            input.value = "";
        }
    });
});

// Protege o texto dos comentários
function escapeHTML(text) {
    return text.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}