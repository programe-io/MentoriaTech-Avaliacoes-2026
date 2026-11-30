// Mensagem de boas-vindas
window.addEventListener("DOMContentLoaded", function() {

    console.log("Bem-vindo ao Blog de Plantas Medicinais!");

    });

    // Efeito nas imagens
    const imagens = document.querySelectorAll(".planta-img");

    imagens.forEach(function(imagem) {

        imagem.addEventListener("click", function() {

                alert("Você selecionou: " + imagem.alt);

                    });

                    });