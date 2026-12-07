
document.querySelectorAll(".actions span:first-child").forEach(coracao => {
    coracao.addEventListener("click", () => {
        coracao.classList.toggle("curtido");

        if (coracao.classList.contains("curtido")) {
            coracao.textContent = "❤️";
        } else {
            coracao.textContent = "♡";
        }
    });
});
