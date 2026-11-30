
const likeButtons = document.querySelectorAll(".like-button");

likeButtons.forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {
            button.textContent = "Curtido ❤️";
        } else {
            button.textContent = "Curtir";
        }
    });
});

const commentButtons = document.querySelectorAll(".comment-button");

commentButtons.forEach(button => {
    button.addEventListener("click", () => {
        const post = button.closest(".post");
        const comments = post.querySelector(".comments");

        comments.style.display =
            comments.style.display === "block" ? "none" : "block";
    });
});

const sendButtons = document.querySelectorAll(".send-comment");

sendButtons.forEach(button => {
    button.addEventListener("click", () => {
        const comments = button.closest(".comments");
        const input = comments.querySelector("input");
        const message = comments.querySelector(".comment-message");

        if (input.value.trim() !== "") {
            message.textContent = "Você comentou: " + input.value;
            input.value = "";
        }
    });
});
