
// CURTIR PUBLICAÇÃO
function curtir(botao) {

    const artigo = botao.closest("article");
    const icone = botao.querySelector("i");
    const curtidas = artigo.querySelector(".curtidas");

    let numero = parseInt(curtidas.innerText.replace(/\D/g, ""));

    if (botao.classList.contains("liked")) {

        botao.classList.remove("liked");
        icone.classList.remove("bxs-heart");
        icone.classList.add("bx-heart");

        curtidas.innerText = (numero - 1) + " curtidas";

    } else {

        botao.classList.add("liked");
        icone.classList.remove("bx-heart");
        icone.classList.add("bxs-heart");

        curtidas.innerText = (numero + 1) + " curtidas";

    }

}

// SALVAR PUBLICAÇÃO
function salvar(botao) {

    const icone = botao.querySelector("i");

    if (icone.classList.contains("bx-bookmark")) {

        icone.classList.remove("bx-bookmark");
        icone.classList.add("bxs-bookmark");

    } else {

        icone.classList.remove("bxs-bookmark");
        icone.classList.add("bx-bookmark");

    }

}

// COMENTAR PUBLICAÇÃO
function comentar(botao) {

    const artigo = botao.closest("article");
    const campo = artigo.querySelector(".comment-input");

    campo.focus();

}

// ADICIONAR COMENTÁRIO
document.addEventListener("DOMContentLoaded", function() {

    const campos = document.querySelectorAll(".comment-input");

    campos.forEach(function(campo) {

        campo.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {

                const texto = campo.value.trim();

                if (texto === "") {
                    return;
                }

                const artigo = campo.closest("article");

                const comentarios = artigo.querySelector(".comments");

                const novoComentario = document.createElement("p");

                novoComentario.className = "text-sm mt-2";

                const usuario = document.createElement("strong");
                usuario.textContent = "meu_perfil ";

                const mensagem = document.createTextNode(texto);

                novoComentario.appendChild(usuario);
                novoComentario.appendChild(mensagem);

                comentarios.after(novoComentario);

                campo.value = "";

            }

        });

    });

});

// SEGUIR USUÁRIO
function seguir(botao) {

    if (botao.innerText === "Seguir") {

        botao.innerText = "Seguindo";
        botao.style.color = "#888";

    } else {

        botao.innerText = "Seguir";
        botao.style.color = "#0095f6";

    }

}

// ABRIR PERFIL
function abrirPerfil() {

    alert("Bem-vindo ao seu perfil!");

}

// PESQUISAR
const pesquisa = document.querySelector('input[placeholder="Pesquisar"]');

if (pesquisa) {

    pesquisa.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            const termo = pesquisa.value.trim();

            if (termo !== "") {
                alert("Você pesquisou por: " + termo);
            }

        }

    });

}
