// FOTO DO PERFIL
const foto = "COLE_A_FOTO_BASE64_AQUI";

document.getElementById("profilePhoto").src = foto;

document.querySelectorAll(".gallery-photo, .main-photo, .small-avatar")
.forEach(img => {
    img.src = foto;
});

// SEGUIR PERFIL
const follow = document.getElementById("follow");
const followers = document.getElementById("followers");

let seguindo = false;
let totalSeguidores = 1250;

follow.addEventListener("click", () => {
    seguindo = !seguindo;

    follow.textContent = seguindo ? "Seguindo" : "Seguir";

    totalSeguidores += seguindo ? 1 : -1;

    followers.textContent =
        totalSeguidores.toLocaleString("pt-BR");

    follow.style.background = seguindo ? "#efefef" : "#0095f6";
    follow.style.color = seguindo ? "#262626" : "white";
});

// CURTIR PUBLICAÇÃO
const like = document.getElementById("like");
const likes = document.getElementById("likes");

let curtido = false;
let quantidade = 125;

like.addEventListener("click", () => {
    curtido = !curtido;

    quantidade += curtido ? 1 : -1;

    like.classList.toggle("liked", curtido);

    like.innerHTML = curtido
        ? '<i class="bx bxs-heart"></i>'
        : '<i class="bx bx-heart"></i>';

    likes.textContent = quantidade + " curtidas";
});

// COMENTÁRIOS
const input = document.getElementById("commentInput");
const comments = document.getElementById("comments");

document.getElementById("publish").addEventListener("click", () => {
    const texto = input.value.trim();

    if (!texto) {
        alert("Digite um comentário!");
        return;
    }

    const comentario = document.createElement("p");
    const nome = document.createElement("strong");

    nome.textContent = "mirella ";
    comentario.append(nome, document.createTextNode(texto));

    comentario.className = "mt-2";

    comments.appendChild(comentario);

    input.value = "";
});

// FOCAR NO CAMPO DE COMENTÁRIO
document.getElementById("commentFocus").addEventListener("click", () => {
    input.focus();
});