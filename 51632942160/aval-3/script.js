
// Inicializar ícones Lucide
lucide.createIcons();

// CURTIDAS
function like(button) {

    if (button.innerHTML === "♡") {
        button.innerHTML = "❤️";
    } else {
        button.innerHTML = "♡";
    }

}

// COMENTÁRIOS
function comment(button) {

    const value = prompt("Digite seu comentário:");

    if (value) {

        const post = button.closest(".post");

        const newComment = document.createElement("p");

        newComment.className = "text-sm mt-2";

        newComment.textContent = "Você: " + value;

        post.querySelector(".p-4").appendChild(newComment);

    }

}

// CRIAR PUBLICAÇÃO
function createPost() {

    const input = document.getElementById("postInput");

    if (!input.value.trim()) {
        alert("Digite alguma coisa!");
        return;
    }

    const post = document.createElement("article");

    post.className = "bg-white border rounded-xl mb-6 post";

    const header = document.createElement("div");

    header.className = "flex items-center gap-3 p-4";

    const avatar = document.createElement("img");

    avatar.src = "https://i.pravatar.cc/100?img=1";

    avatar.className = "w-10 h-10 rounded-full";

    const username = document.createElement("strong");

    username.className = "text-sm";

    username.textContent = "seu_usuario";

    header.append(avatar, username);

    const content = document.createElement("div");

    content.className = "p-4";

    const caption = document.createElement("p");

    caption.className = "text-sm";

    caption.textContent = input.value;

    const actions = document.createElement("div");

    actions.className = "flex gap-5 text-2xl mb-3";

    const heart = document.createElement("button");

    heart.textContent = "♡";

    heart.onclick = () => like(heart);

    actions.appendChild(heart);

    content.append(actions, caption);

    post.append(header, content);

    document.getElementById("newPosts").prepend(post);

    input.value = "";

}

// SUGESTÕES DE USUÁRIOS
const users = [
    ["ana_silva", 20],
    ["lucas.dev", 25],
    ["carol_m", 30],
    ["pedro_fotos", 35]
];

const suggestions = document.getElementById("suggestions");

users.forEach(user => {

    const div = document.createElement("div");

    div.className = "flex items-center gap-3 mb-5";

    const img = document.createElement("img");

    img.src = `https://i.pravatar.cc/100?img=${user[1]}`;

    img.className = "w-9 h-9 rounded-full";

    const name = document.createElement("span");

    name.textContent = user[0];

    name.className = "text-sm font-semibold";

    const button = document.createElement("button");

    button.textContent = "Seguir";

    button.className = "ml-auto text-insta text-xs font-bold";

    button.onclick = () => {

        button.textContent =
            button.textContent === "Seguir"
            ? "Seguindo"
            : "Seguir";

    };

    div.append(img, name, button);

    suggestions.appendChild(div);

});
