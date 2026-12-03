
// Botão seguir
const botaoSeguir = document.querySelector(".botao");
const seguidores = document.querySelector(".estatisticas span:nth-child(2) b");

let seguindo = false;
let quantidadeSeguidores = 500;

botaoSeguir.addEventListener("click", function() {
    seguindo = !seguindo;

    if (seguindo) {
        quantidadeSeguidores++;
        botaoSeguir.textContent = "Seguindo ❤️";
        botaoSeguir.style.background = "#800000";
    } else {
        quantidadeSeguidores--;
        botaoSeguir.textContent = "Seguir";
        botaoSeguir.style.background = "#cc0000";
    }

    seguidores.textContent = quantidadeSeguidores;
});

// Curtir publicações
const posts = document.querySelectorAll(".post");

posts.forEach(function(post) {
    post.style.cursor = "pointer";

    post.addEventListener("click", function() {
        if (post.classList.contains("curtido")) {
            post.classList.remove("curtido");
            post.style.background = "#ffcccc";
            alert("Curtida removida ❤️");
        } else {
            post.classList.add("curtido");
            post.style.background = "#cc0000";
            alert("Você curtiu a publicação! ❤️");
        }
    });
});
