const imagens = document.querySelectorAll(".img-fake");

imagens.forEach((imagem) => {
  imagem.addEventListener("click", () => {
    imagem.classList.toggle("selecionada");
  });
});n