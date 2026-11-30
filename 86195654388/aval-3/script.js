
js = r"""
// CURTIR PUBLICAÇÕES
document.querySelectorAll(".post").forEach(post => {

    const botaoCurtir = post.querySelector(".curtir");
    const likes = post.querySelector(".likes");

    let curtido = false;
    let quantidade = 0;

    botaoCurtir.addEventListener("click", () => {

        curtido = !curtido;

        quantidade += curtido ? 1 : -1;

        botaoCurtir.textContent =
            curtido ? "❤️ Curtido" : "🤍 Curtir";

        likes.textContent = quantidade + " curtidas";

    });

});


// ADICIONAR COMENTÁRIOS
document.querySelectorAll(".form-comentario").forEach(form => {

    form.addEventListener("submit", event => {

        event.preventDefault();

        const input = form.querySelector("input");
        const comentarios = form.parentElement.querySelector(".comentarios");

        const texto = input.value.trim();

        if (texto === "") return;

        const novoComentario = document.createElement("p");

        const usuario = document.createElement("strong");
        usuario.textContent = "010.motorzinho: ";

        novoComentario.appendChild(usuario);
        novoComentario.appendChild(
            document.createTextNode(texto)
        );

        comentarios.appendChild(novoComentario);

        input.value = "";

    });

});


// SEGUIR USUÁRIOS
document.querySelectorAll(".sugestao button").forEach(botao => {

    botao.addEventListener("click", () => {

        if (botao.textContent === "Seguir") {
            botao.textContent = "Seguindo";
            botao.style.color = "#888";
        } else {
            botao.textContent = "Seguir";
            botao.style.color = "#0095f6";
        }

    });

});


// PESQUISAR USUÁRIOS
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", () => {

    const termo = pesquisa.value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {

        const nome = post.querySelector(".usuario strong")
            .textContent.toLowerCase();

        post.style.display = nome.includes(termo) ? "block" : "none";

    });

});


// COMPARTILHAR PUBLICAÇÕES
document.querySelectorAll(".compartilhar").forEach(botao => {

    botao.addEventListener("click", async () => {

        try {

            if (navigator.share) {
                await navigator.share({
                    title: "Instagram Clone",
                    text: "Confira esta publicação!"
                });
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(
                    window.location.href
                );

                alert("Link copiado!");
            } else {
                alert("Compartilhamento não disponível neste navegador.");
            }

        } catch (erro) {
            console.log("Compartilhamento cancelado.");
        }

    });

});


// BOTÃO COMENTAR
document.querySelectorAll(".comentar").forEach(botao => {

    botao.addEventListener("click", () => {

        const input = botao.closest(".post")
            .querySelector(".form-comentario input");

        input.focus();

    });

});

console.log("Instagram Clone funcionando!");
"""

with open("instagram-clone/script.js", "w", encoding="utf-8") as f:
    f.write(js)

print("Arquivo JavaScript criado!")
