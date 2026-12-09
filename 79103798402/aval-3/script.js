document.addEventListener("DOMContentLoaded", () => {
    const likeBtn = document.getElementById("likeBtn");
    const heartIcon = document.getElementById("heartIcon");
    const likesNumber = document.getElementById("likesNumber");
    const postMedia = document.getElementById("postMedia");
    const heartOverlay = document.getElementById("heartOverlay");
    const saveBtn = document.getElementById("saveBtn");
    const saveIcon = document.getElementById("saveIcon");

    let isLiked = false;
    let likes = 1234;
    let isSaved = false;

    // Atualiza visualmente o botão de curtir e o contador
    function toggleLike(forceLike = false) {
        if (forceLike && isLiked) return;

        isLiked = !isLiked;
        if (isLiked) {
            likes++;
            heartIcon.setAttribute("fill", "#ed4956");
            heartIcon.setAttribute("stroke", "#ed4956");
        } else {
            likes--;
            heartIcon.setAttribute("fill", "none");
            heartIcon.setAttribute("stroke", "currentColor");
        }
        likesNumber.textContent = likes.toLocaleString("pt-BR");
    }

    // Clique no ícone de coração
    likeBtn.addEventListener("click", () => toggleLike());

    // Duplo clique na imagem do post
    postMedia.addEventListener("dblclick", () => {
        toggleLike(true);
        heartOverlay.classList.add("show");
        setTimeout(() => {
            heartOverlay.classList.remove("show");
        }, 700);
    });

    // Botão de salvar postagem (bandeirinha)
    saveBtn.addEventListener("click", () => {
        isSaved = !isSaved;
        if (isSaved) {
            saveIcon.setAttribute("fill", "#262626");
        } else {
            saveIcon.setAttribute("fill", "none");
        }
    });
});
