
const imagens = document.querySelectorAll(".galeria img");

imagens.forEach(imagem => {
    imagem.addEventListener("click", () => {
        window.open(imagem.src, "_blank");
    });
});
