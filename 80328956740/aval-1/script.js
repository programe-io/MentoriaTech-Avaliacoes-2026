
const themeButton = document.getElementById("themeButton");
const newPostButton = document.getElementById("newPostButton");
const postForm = document.getElementById("postForm");
const publishButton = document.getElementById("publishButton");
const cancelButton = document.getElementById("cancelButton");
const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

// Modo claro e escuro
themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeButton.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Abrir formulário
newPostButton.addEventListener("click", () => {
    postForm.classList.remove("hidden");
});

// Fechar formulário
cancelButton.addEventListener("click", () => {
    postForm.classList.add("hidden");
});

// Criar publicação
publishButton.addEventListener("click", () => {
    const title = document.getElementById("postTitle").value.trim();
    const category = document.getElementById("postCategory").value.trim();
    const description = document.getElementById("postDescription").value.trim();

    if (!title || !category || !description) {
        alert("Preencha todos os campos!");
        return;
    }

    const card = document.createElement("article");
    card.className = "post-card";

    const image = document.createElement("div");
    image.className = "post-image image-two";
    image.textContent = category.toUpperCase();

    const info = document.createElement("div");
    info.className = "post-info";

    const date = document.createElement("small");
    date.textContent = new Date().toLocaleDateString("pt-BR");

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    const footer = document.createElement("div");
    footer.className = "post-footer";

    const author = document.createElement("span");
    author.textContent = "Por Administrador";

    const like = document.createElement("button");
    like.className = "like-button";
    like.innerHTML = "♡ <span>0</span>";

    footer.append(author, like);
    info.append(date, heading, paragraph, footer);
    card.append(image, info);

    postsContainer.prepend(card);

    document.getElementById("postTitle").value = "";
    document.getElementById("postCategory").value = "";
    document.getElementById("postDescription").value = "";

    postForm.classList.add("hidden");

    updateLikes();
    updateSearch();

    alert("Publicação criada com sucesso!");
});

// Curtidas
function updateLikes() {
    document.querySelectorAll(".like-button").forEach(button => {
        button.onclick = () => {
            const count = button.querySelector("span");
            const liked = button.classList.toggle("liked");

            count.textContent = Number(count.textContent) + (liked ? 1 : -1);
            button.firstChild.textContent = liked ? "♥ " : "♡ ";
        };
    });
}

updateLikes();

// Pesquisa
function updateSearch() {
    const term = searchInput.value.toLowerCase().trim();
    const cards = document.querySelectorAll(".post-card");
    let visible = 0;

    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const matches = text.includes(term);

        card.style.display = matches ? "" : "none";

        if (matches) visible++;
    });

    emptyMessage.classList.toggle("hidden", visible > 0);
}

searchInput.addEventListener("input", updateSearch);

// Filtro de categorias
document.querySelectorAll("[data-category]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        searchInput.value = link.dataset.category;
        updateSearch();

        document.getElementById("artigos").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Inscrição
document.getElementById("subscribeButton").addEventListener("click", () => {
    const email = document.getElementById("emailInput").value.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Digite um e-mail válido!");
        return;
    }

    alert("Inscrição realizada com sucesso!");

    document.getElementById("emailInput").value = "";
});
  