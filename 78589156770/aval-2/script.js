
// FUNÇÃO DE CURTIR
function curtir(botao) {

    const post = botao.closest(".post");
    const contador = post.querySelector(".comments span");

    let quantidade = Number(contador.textContent);

    if (botao.classList.contains("curtido")) {

        quantidade--;

        botao.innerHTML = "♡ Curtir";
        botao.classList.remove("curtido");

    } else {

        quantidade++;

        botao.innerHTML = "♥ Curtido";
        botao.classList.add("curtido");
    }

    contador.textContent = quantidade;
}


// FUNÇÃO DE COMENTAR
function comentar() {

    const comentario = prompt(
        "🕵️ Deixe seu comentário sobre a investigação:"
    );

    if (comentario && comentario.trim() !== "") {

        alert(
            "Comentário enviado com sucesso!\n\n" + comentario
        );

    } else if (comentario !== null) {

        alert("Digite um comentário antes de enviar!");

    }
}


// FUNÇÃO DE COMPARTILHAR
function compartilhar() {

    const link = window.location.href;

    if (navigator.share) {

        navigator.share({
            title: "The Mentalist",
            text: "Confira este mini feed inspirado em The Mentalist!",
            url: link
        });

    } else {

        navigator.clipboard.writeText(link)
            .then(() => {
                alert("Link copiado com sucesso!");
            })
            .catch(() => {
                alert("Não foi possível copiar o link.");
            });

    }
}


// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {

    console.log(
        "🔴 Bem-vindo ao arquivo confidencial do CBI!"
    );

});


// EFEITO DE INVESTIGAÇÃO
const titulo = document.querySelector(".intro h2");

if (titulo) {

    titulo.addEventListener("click", function() {

        alert(
            "Toda pista importa. Observe os detalhes! 🔍"
        );

    });

}
