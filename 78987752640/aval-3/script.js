
// Inicializar os ícones
lucide.createIcons();

// Função para curtir publicação
function curtir(botao) {

    // Localizar o artigo
    const artigo = botao.closest(".post");

    // Localizar o ícone
    const icone = botao.querySelector("svg");

    // Localizar o contador
    const contador = artigo.querySelector(".likes span");

    // Converter curtidas em número
    let likes = parseInt(
        contador.textContent.replace(/\./g, "")
    );

    // Verificar se já está curtido
    if (botao.classList.contains("curtido")) {

        botao.classList.remove("curtido");

        icone.style.fill = "none";
        icone.style.color = "black";

        likes--;

    } else {

        botao.classList.add("curtido");

        icone.style.fill = "red";
        icone.style.color = "red";

        likes++;
    }

    // Atualizar contador
    contador.textContent = likes.toLocaleString("pt-BR");

}
