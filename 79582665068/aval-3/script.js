
const recipes = [
    {
        id: 1,
        title: "Bolo de Chocolate",
        author: "Maria Oliveira",
        category: "Chocolate",
        time: "45 minutos",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
        avatar: "https://i.pravatar.cc/100?img=5",
        likes: 245,
        ingredients: [
            "2 xícaras de farinha de trigo",
            "1 xícara de açúcar",
            "1 xícara de chocolate em pó",
            "3 ovos",
            "1 xícara de leite",
            "1/2 xícara de óleo",
            "1 colher de fermento"
        ],
        instructions: "Misture os ovos, açúcar e óleo. Acrescente o leite, a farinha e o chocolate. Por último, adicione o fermento. Coloque em uma forma untada e asse em forno preaquecido a 180°C por aproximadamente 35 a 40 minutos."
    },
    {
        id: 2,
        title: "Bolo de Morango",
        author: "Juliana Santos",
        category: "Frutas",
        time: "50 minutos",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800",
        avatar: "https://i.pravatar.cc/100?img=9",
        likes: 189,
        ingredients: [
            "2 xícaras de farinha",
            "1 xícara de açúcar",
            "3 ovos",
            "1 xícara de leite",
            "1 colher de fermento",
            "Morangos a gosto"
        ],
        instructions: "Bata os ovos com o açúcar, acrescente o leite e a farinha. Misture o fermento delicadamente. Asse a 180°C até dourar. Depois de frio, decore com morangos."
    },
    {
        id: 3,
        title: "Bolo Caseiro de Cenoura",
        author: "Pedro Lima",
        category: "Caseiros",
        time: "40 minutos",
        image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=800",
        avatar: "https://i.pravatar.cc/100?img=8",
        likes: 320,
        ingredients: [
            "3 cenouras médias",
            "3 ovos",
            "1 xícara de óleo",
            "2 xícaras de açúcar",
            "2 xícaras de farinha",
            "1 colher de fermento"
        ],
        instructions: "Bata no liquidificador as cenouras, os ovos e o óleo. Misture com açúcar e farinha. Acrescente o fermento e asse em forno preaquecido a 180°C até ficar pronto."
    },
    {
        id: 4,
        title: "Bolo de Festa",
        author: "Gabriela Costa",
        category: "Festas",
        time: "60 minutos",
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800",
        avatar: "https://i.pravatar.cc/100?img=15",
        likes: 410,
        ingredients: [
            "3 xícaras de farinha",
            "2 xícaras de açúcar",
            "4 ovos",
            "1 xícara de leite",
            "3 colheres de manteiga",
            "1 colher de fermento"
        ],
        instructions: "Bata a manteiga com o açúcar e os ovos. Adicione a farinha e o leite. Misture o fermento e leve ao forno preaquecido a 180°C até assar. Espere esfriar antes de rechear e decorar."
    }
];

const feed = document.getElementById("feed");
const search = document.getElementById("search");

function renderRecipes(list) {
    feed.innerHTML = "";

    if (!list.length) {
        feed.innerHTML = "<p>Nenhuma receita encontrada. 🍰</p>";
        return;
    }

    list.forEach(recipe => {
        const card = document.createElement("article");
        card.className = "card";

        const author = document.createElement("div");
        author.className = "author";

        const avatar = document.createElement("img");
        avatar.src = recipe.avatar;
        avatar.alt = "";

        const authorName = document.createElement("strong");
        authorName.textContent = recipe.author;

        author.append(avatar, authorName);

        const img = document.createElement("img");
        img.className = "card-image";
        img.src = recipe.image;
        img.alt = recipe.title;

        const content = document.createElement("div");
        content.className = "card-content";

        const title = document.createElement("h3");
        title.textContent = recipe.title;

        const description = document.createElement("p");
        description.textContent = recipe.category + " • Receita deliciosa!";

        const info = document.createElement("div");
        info.className = "recipe-info";
        info.textContent = "⏱️ " + recipe.time + " | ❤️ " + recipe.likes;

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const like = document.createElement("button");
        like.className = "like";
        like.textContent = "♡ Curtir";

        like.addEventListener("click", () => {
            const active = like.classList.toggle("active");

            recipe.likes += active ? 1 : -1;
            like.textContent = active ? "♥ Curtido" : "♡ Curtir";
            info.textContent = "⏱️ " + recipe.time + " | ❤️ " + recipe.likes;
        });

        const comment = document.createElement("button");
        comment.textContent = "💬 Comentar";

        comment.addEventListener("click", () => {
            const message = prompt("Escreva seu comentário:");

            if (message && message.trim()) {
                alert("Comentário adicionado: " + message.trim());
            }
        });

        const details = document.createElement("button");
        details.className = "details";
        details.textContent = "Ver receita";

        details.addEventListener("click", () => showDetails(recipe));

        actions.append(like, comment, details);
        content.append(author, title, description, info, actions);
        card.append(img, content);
        feed.appendChild(card);
    });
}

function showDetails(recipe) {
    const details = document.getElementById("recipeDetails");

    details.replaceChildren();

    const image = document.createElement("img");
    image.src = recipe.image;
    image.alt = recipe.title;
    image.className = "detail-image";

    const title = document.createElement("h2");
    title.textContent = recipe.title;

    const time = document.createElement("p");
    time.textContent = "⏱️ Tempo: " + recipe.time;

    const ingredientsTitle = document.createElement("h3");
    ingredientsTitle.textContent = "🧁 Ingredientes";

    const list = document.createElement("ul");

    recipe.ingredients.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });

    const instructionsTitle = document.createElement("h3");
    instructionsTitle.textContent = "👩‍🍳 Modo de preparo";

    const instructions = document.createElement("p");
    instructions.textContent = recipe.instructions;

    details.append(
        image,
        title,
        time,
        ingredientsTitle,
        list,
        instructionsTitle,
        instructions
    );

    document.getElementById("detailsModal").classList.add("show");
}

document.querySelectorAll(".categories button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".categories button")
            .forEach(item => item.classList.remove("selected"));

        button.classList.add("selected");

        const category = button.dataset.category;

        const filtered = category === "Todos"
            ? recipes
            : recipes.filter(recipe => recipe.category === category);

        renderRecipes(filtered);
    });
});

search.addEventListener("input", () => {
    const term = search.value.toLowerCase();

    renderRecipes(
        recipes.filter(recipe =>
            recipe.title.toLowerCase().includes(term) ||
            recipe.category.toLowerCase().includes(term) ||
            recipe.author.toLowerCase().includes(term)
        )
    );
});

const recipeModal = document.getElementById("recipeModal");

document.getElementById("openForm").addEventListener("click", () => {
    recipeModal.classList.add("show");
});

document.getElementById("closeModal").addEventListener("click", () => {
    recipeModal.classList.remove("show");
});

document.getElementById("closeDetails").addEventListener("click", () => {
    document.getElementById("detailsModal").classList.remove("show");
});

document.getElementById("recipeForm").addEventListener("submit", event => {
    event.preventDefault();

    const form = event.target;
    const data = new FormData(form);

    const newRecipe = {
        id: Date.now(),
        title: data.get("title").trim(),
        author: data.get("author").trim(),
        image: data.get("image").trim(),
        category: data.get("category"),
        time: data.get("time").trim(),
        ingredients: data.get("ingredients").split(",").map(x => x.trim()).filter(Boolean),
        instructions: data.get("instructions").trim(),
        avatar: "https://i.pravatar.cc/100?img=12",
        likes: 0
    };

    if (!newRecipe.ingredients.length) return;

    recipes.unshift(newRecipe);

    renderRecipes(recipes);
    search.value = "";

    document.querySelectorAll(".categories button")
        .forEach(button => button.classList.remove("selected"));

    document.querySelector('[data-category="Todos"]')
        .classList.add("selected");

    recipeModal.classList.remove("show");
    form.reset();

    alert("Receita publicada com sucesso! 🎂");
});

renderRecipes(recipes);
