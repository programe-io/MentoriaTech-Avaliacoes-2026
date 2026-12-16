
// Selecionar os elementos
const coracoes = document.querySelectorAll(".bx-heart");
const comentarios = document.querySelectorAll(".bx-message-rounded");
const favoritos = document.querySelectorAll(".bx-bookmark");

// Curtir publicação
coracoes.forEach(coracao => {
    coracao.addEventListener("click", function() {

        this.classList.toggle("curtido");

        if (this.classList.contains("curtido")) {
            this.style.color = "red";
            alert("Você curtiu esta publicação! ❤️");
        } else {
            this.style.color = "black";
            alert("Você removeu a curtida.");
        }

    });
});

// Salvar publicação
favoritos.forEach(favorito => {
    favorito.addEventListener("click", function() {

        this.classList.toggle("salvo");

        if (this.classList.contains("salvo")) {
            this.style.color = "blue";
            alert("Publicação salva!");
        } else {
            this.style.color = "black";
            alert("Publicação removida dos salvos.");
        }

    });
});

// Abrir comentários
comentarios.forEach(comentario => {
    comentario.addEventListener("click", function() {
        const mensagem = prompt("Digite seu comentário:");

        if (mensagem) {
            alert("Comentário enviado: " + mensagem);
        }
    });
});

// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Instagram Clone carregado com sucesso!");
});
