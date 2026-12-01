
const imagens = document.querySelectorAll(".galeria img");

imagens.forEach(function(imagem) {
    imagem.addEventListener("click", function() {
            imagem.classList.toggle("selecionada");
                });
                });

                const ano = new Date().getFullYear();

                document.querySelector("footer p").textContent =
                    "Meu Blog de Jogos - " + ano;
