
// Sistema de curtidas
document.querySelectorAll(".curtir").forEach(botao => {
    botao.addEventListener("click", () => {
        const contador = botao.querySelector("span");
        contador.textContent = Number(contador.textContent) + 1;
    });
});

// Sistema de pesquisa
const busca = document.getElementById("busca");

busca.addEventListener("input", () => {
    const texto = busca.value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {
        const conteudo = post.textContent.toLowerCase();

        post.style.display = conteudo.includes(texto)
            ? "block"
            : "none";
    });
});

// Adicionar publicação
const adicionar = document.getElementById("adicionar");

adicionar.addEventListener("click", () => {
    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (titulo === "" || descricao === "") {
        alert("Preencha todos os campos!");
        return;
    }

    const post = document.createElement("article");
    post.classList.add("post");

    post.innerHTML = `
        <h3></h3>
        <p></p>
        <button class="curtir">❤️ Curtir <span>0</span></button>
    `;

    post.querySelector("h3").textContent = titulo;
    post.querySelector("p").textContent = descricao;

    post.querySelector(".curtir").addEventListener("click", () => {
        const contador = post.querySelector("span");
        contador.textContent = Number(contador.textContent) + 1;
    });

    document.getElementById("listaPosts").prepend(post);

    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";

    alert("Publicação adicionada com sucesso!");
});
