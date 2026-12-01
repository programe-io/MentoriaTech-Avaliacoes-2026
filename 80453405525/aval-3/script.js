
const likeButton = document.getElementById("like-btn");
const menuButton = document.getElementById("menu-btn");

// Curtir postagem
likeButton.addEventListener("click", function () {
    likeButton.classList.toggle("liked");

    if (likeButton.classList.contains("liked")) {
        likeButton.innerHTML = '<i class="bx bxs-heart"></i>';
    } else {
        likeButton.innerHTML = '<i class="bx bx-heart"></i>';
    }
});

// Botão de menu
menuButton.addEventListener("click", function () {
    alert("Menu do Instagram");
});

// Adicionar story
const addStory = document.querySelector(".add-story");

addStory.addEventListener("click", function () {
    alert("Você clicou para adicionar um story!");
});
