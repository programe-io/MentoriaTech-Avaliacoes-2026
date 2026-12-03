// SISTEMA DE CURTIDAS
document.querySelectorAll(".like-btn").forEach(botao => {
    botao.addEventListener("click", () => {

        const icone = botao.querySelector("i");
        const postagem = botao.closest(".post");
        const curtidas = postagem.querySelector(".likes");

        let quantidade = Number(
            curtidas.textContent.replace(/\D/g, "")
        );

        if (botao.classList.contains("liked")) {
            botao.classList.remove("liked");
            icone.className = "bx bx-heart";
            quantidade--;
        } else {
            botao.classList.add("liked");
            icone.className = "bx bxs-heart";
            quantidade++;
        }

        curtidas.textContent = quantidade.toLocaleString("pt-BR")
            + " curtidas";
    });
});

// SISTEMA DE COMENTÁRIOS
document.querySelectorAll(".publish-btn").forEach(botao => {
    botao.addEventListener("click", () => {

        const postagem = botao.closest(".post");
        const input = postagem.querySelector(".comment-input");

        if (input.value.trim() === "") {
            alert("Digite um comentário!");
            return;
        }

        const comentario = document.createElement("p");

        comentario.className = "mt-2 text-sm";
        comentario.innerHTML = "<strong>meu_perfil</strong> ";

        comentario.textContent = "meu_perfil " + input.value;

        const area = postagem.querySelector(".p-3");
        const campo = postagem.querySelector(".flex.mt-3");

        area.insertBefore(comentario, campo);

        input.value = "";
    });
});

// BOTÃO DE COMENTÁRIO
document.querySelectorAll(".comment-btn").forEach(botao => {
    botao.addEventListener("click", () => {
        const postagem = botao.closest(".post");
        postagem.querySelector(".comment-input").focus();
    });
});

// SISTEMA DE PESQUISA
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", () => {
    const texto = pesquisa.value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {
        post.style.display = post.textContent
            .toLowerCase()
            .includes(texto) ? "block" : "none";
    });
});

// SUGESTÕES DE USUÁRIOS
const usuarios = [
    {nome: "ana.santos", foto: 15},
    {nome: "pedro.oficial", foto: 20},
    {nome: "juliana", foto: 25}
];

const sugestoes = document.getElementById("sugestoes");

usuarios.forEach(usuario => {

    const div = document.createElement("div");

    div.className = "flex items-center gap-3 mb-4";

    const imagem = document.createElement("img");
    imagem.src = `https://i.pravatar.cc/100?img=${usuario.foto}`;
    imagem.className = "avatar";

    const nome = document.createElement("strong");
    nome.textContent = usuario.nome;
    nome.className = "text-sm";

    const seguir = document.createElement("button");
    seguir.textContent = "Seguir";
    seguir.className = "text-blue-500 ml-auto text-sm font-bold";

    seguir.addEventListener("click", () => {
        seguir.textContent =
            seguir.textContent === "Seguir" ? "Seguindo" : "Seguir";
    });

    div.append(imagem, nome, seguir);
    sugestoes.appendChild(div);
});

console.log("Instagram Clone carregado com sucesso!");