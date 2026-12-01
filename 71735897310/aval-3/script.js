// Interações básicas para curtidas, botões de seguir e busca no feed
document.querySelectorAll(".btn-curtir").forEach((botao) => {
    botao.addEventListener("click", () => {
        const icone = botao.querySelector("i");
        const artigo = botao.closest("article");
        const contador = artigo.querySelector(".contador-curtidas");
        const estaCurtido = icone.classList.toggle("curtido");

        let total = Number(contador.textContent.replace(/\D/g, "")) || 0;
        total = estaCurtido ? total + 1 : Math.max(0, total - 1);
        contador.textContent = `${total.toLocaleString("pt-BR")} curtidas`;
    });
});

document.querySelectorAll(".btn-seguir").forEach((botao) => {
    botao.addEventListener("click", () => {
        const seguindo = botao.classList.toggle("seguindo");
        botao.textContent = seguindo ? "seguindo" : "seguir";
    });
});

const campoBusca = document.getElementById("campo-busca");
if (campoBusca) {
    campoBusca.addEventListener("input", (evento) => {
        const termo = evento.target.value.toLowerCase().trim();
        document.querySelectorAll("main article").forEach((post) => {
            const textoPost = post.textContent.toLowerCase();
            post.style.display = textoPost.includes(termo) ? "" : "none";
        });
    });
}