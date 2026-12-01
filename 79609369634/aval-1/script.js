// Pega todas as imagens falsas da galeria
const imagens = document.querySelectorAll(".img-fake");

// Quando clicar em uma imagem, ela fica selecionada
imagens.forEach((imagem) => {
  imagem.addEventListener("click", () => {
    imagem.classList.toggle("selecionada");
    alert("Você clicou em: " + imagem.textContent);
  });
});

// Quando clicar na foto de perfil, mostra uma mensagem
const fotoPerfil = document.querySelector(".sobre img");

fotoPerfil.addEventListener("click", () => {
  alert("Esse é o Jonathan W.!");
});