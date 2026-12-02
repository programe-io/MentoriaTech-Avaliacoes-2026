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
        "🥋 Digite seu comentário:"
    );

    if (comentario && comentario.trim() !== "") {

        alert("Comentário enviado: " + comentario);

    } else if (comentario !== null) {

        alert("Digite um comentário!");

    }

}


// FUNÇÃO DE COMPARTILHAR

function compartilhar() {

    const link = window.location.href;

    if (navigator.share) {

        navigator.share({

            title: "Cobra Kai",

            text: "Confira este mini feed de Cobra Kai! 🐍",

            url: link

        });

    } else {

        navigator.clipboard.writeText(link)
            .then(function() {

                alert("Link copiado com sucesso!");

            })
            .catch(function() {

                alert("Não foi possível copiar o link.");

            });

    }

}


// EFEITO DE BOAS-VINDAS

window.addEventListener("load", function() {

    console.log(
        "🐍 Bem-vindo ao Cobra Kai! Strike First. Strike Hard. No Mercy."
    );

});


// INTERAÇÃO COM O MENU

const links = document.querySelectorAll("nav a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log(
            "Você acessou: " + link.textContent
        );

    });

});


// EFEITO NOS AVATARES

const avatares = document.querySelectorAll(".avatar");

avatares.forEach(function(avatar) {

    avatar.addEventListener("click", function() {

        alert("🥋 O treinamento nunca termina!");

    });

});
