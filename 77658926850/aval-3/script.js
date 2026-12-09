
// CADASTRO
function cadastrar() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Preencha usuário e senha!");
        return;
    }

    localStorage.setItem("instaUser", username);
    localStorage.setItem("instaPassword", password);

    alert("Cadastro realizado com sucesso!");
}

// LOGIN
function entrar() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (
        username === localStorage.getItem("instaUser") &&
        password === localStorage.getItem("instaPassword")
    ) {
        document.getElementById("login").classList.add("hidden");
        document.getElementById("app").classList.remove("hidden");

        document.getElementById("profileName").textContent = username;
    } else {
        alert("Usuário ou senha incorretos!");
    }
}

// SAIR
function sair() {
    document.getElementById("app").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");
}

// NAVEGAÇÃO
function pagina(nome) {
    document.querySelectorAll(".pagina").forEach(p => {
        p.classList.add("hidden");
    });

    document.getElementById(nome).classList.remove("hidden");
}

// PUBLICAÇÕES INICIAIS
const posts = [
    {
        user: "mariana",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700",
        description: "Aproveitando a natureza! ☀️",
        likes: 128
    },
    {
        user: "pedro",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700",
        description: "Um lugar incrível! 🌎",
        likes: 85
    }
];

const feed = document.getElementById("feed");

function mostrarPosts() {
    feed.innerHTML = "";

    posts.forEach((post, index) => {
        const article = document.createElement("article");
        article.className = "post";

        article.innerHTML = `
            <div class="post-header">
                <div class="post-avatar">👤</div>
                <span>${post.user}</span>
            </div>

            <img class="post-image" src="${post.image}">

            <div class="post-actions">
                <button onclick="curtir(${index}, this)">♡</button>
                <button onclick="alert('Comentários em breve!')">💬</button>
                <button onclick="alert('Compartilhamento em breve!')">➤</button>
            </div>

            <div class="post-info">
                <strong id="likes-${index}">${post.likes} curtidas</strong>
                <p><strong>${post.user}</strong> ${post.description}</p>
            </div>
        `;

        feed.appendChild(article);
    });
}

mostrarPosts();

// CURTIR
function curtir(index, button) {
    const liked = button.textContent === "❤️";

    if (liked) {
        posts[index].likes--;
        button.textContent = "♡";
    } else {
        posts[index].likes++;
        button.textContent = "❤️";
    }

    document.getElementById(`likes-${index}`).textContent =
        posts[index].likes + " curtidas";
}

// ENVIAR MENSAGEM
function enviarMensagem() {
    const input = document.getElementById("message");
    const chat = document.getElementById("chat");

    if (!input.value.trim()) return;

    const mensagem = document.createElement("div");
    mensagem.className = "message";
    mensagem.textContent = input.value;

    chat.appendChild(mensagem);
    input.value = "";

    chat.scrollTop = chat.scrollHeight;
}

// ENVIAR IMAGEM
function enviarImagem(event) {
    const file = event.target.files[0];

    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();

    reader.onload = function(e) {
        const mensagem = document.createElement("div");
        mensagem.className = "message";

        const img = document.createElement("img");
        img.src = e.target.result;

        mensagem.appendChild(img);
        document.getElementById("chat").appendChild(mensagem);
    };

    reader.readAsDataURL(file);
}

// PUBLICAR STORY
function publicarStory() {
    const file = document.getElementById("storyFile").files[0];

    if (!file || !file.type.startsWith("image/")) {
        alert("Selecione uma imagem!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        document.getElementById("storyPreview").innerHTML = "";

        const img = document.createElement("img");
        img.src = e.target.result;

        document.getElementById("storyPreview").appendChild(img);
    };

    reader.readAsDataURL(file);
}

// EDITAR PERFIL
function editarPerfil() {
    const novoNome = prompt("Digite seu novo nome:");

    if (novoNome && novoNome.trim()) {
        const nome = novoNome.trim();

        document.getElementById("profileName").textContent = nome;
        localStorage.setItem("instaUser", nome);
    }
}
