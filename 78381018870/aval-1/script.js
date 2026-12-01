
// Ativar e desativar modo escuro
function modoEscuro() {
    document.body.classList.toggle("dark");
}

// Mostrar conteúdo dos artigos
function lerMais(titulo, texto) {
    alert(titulo + "\n\n" + texto);
}

// Pesquisa de artigos
const pesquisa = document.getElementById("pesquisa");
const posts = document.querySelectorAll(".post");

pesquisa.addEventListener("input", function() {
    const termo = pesquisa.value.toLowerCase();

    posts.forEach(post => {
        const conteudo = post.innerText.toLowerCase();

        post.style.display = conteudo.includes(termo)
            ? "block"
            : "none";
    });
});
