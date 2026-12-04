
const feed = document.getElementById("feed");
const publish = document.getElementById("publish");
const postText = document.getElementById("postText");

// Curtir publicação
feed.addEventListener("click", function(event) {

    const botao = event.target.closest(".like");

    if (botao) {
        botao.classList.toggle("active");

        const artigo = botao.closest("article");
        const likes = artigo.querySelector(".likes");

        let quantidade = Number(
            likes.textContent.replace(/\D/g, "")
        );

        quantidade += botao.classList.contains("active") ? 1 : -1;

        likes.textContent = quantidade + " curtidas";

        botao.innerHTML = botao.classList.contains("active")
            ? '<i class="bx bxs-heart"></i>'
            : '<i class="bx bx-heart"></i>';
    }
});

// Criar publicação
publish.addEventListener("click", function() {

    const texto = postText.value.trim();

    if (texto === "") {
        alert("Digite uma publicação!");
        return;
    }

    const artigo = document.createElement("article");

    artigo.className = "bg-white border rounded-lg mb-4";

    artigo.innerHTML = `
        <header class="flex items-center gap-3 p-3">
            <img src="https://i.pravatar.cc/150?img=12"
                 class="profile">
            <strong>Meu Perfil</strong>
        </header>

        <div class="p-3">
            <p>${escapeHTML(texto)}</p>

            <div class="flex gap-4 text-2xl mt-3">
                <button class="like">
                    <i class="bx bx-heart"></i>
                </button>

                <button>
                    <i class="bx bx-comment"></i>
                </button>
            </div>

            <p class="likes mt-2 font-semibold">0 curtidas</p>
        </div>
    `;

    feed.prepend(artigo);

    postText.value = "";
});

// Evitar inserir HTML digitado pelo usuário
function escapeHTML(texto) {
    return texto.replace(/[&<>"']/g, function(letra) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[letra];
    });
}
