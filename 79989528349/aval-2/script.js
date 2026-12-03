// =================================
// MENTORIA TECH - JAVASCRIPT
// =================================

// BOTÃO SEGUIR
let seguindo = false;
let seguidores = 1500;

function seguir() {
    const botao = document.querySelector(".follow");
    const contador = document.querySelector(".followers");

    seguindo = !seguindo;

    if (seguindo) {
        seguidores++;
        botao.innerText = "Seguindo";
        botao.style.background = "#ddd";
        botao.style.color = "#262626";
    } else {
        seguidores--;
        botao.innerText = "Seguir";
        botao.style.background = "#0095f6";
        botao.style.color = "white";
    }

    contador.innerText = seguidores.toLocaleString("pt-BR");
}

// CURTIR PUBLICAÇÕES
function curtir(botao) {
    const curtido = botao.classList.toggle("liked");

    botao.innerText = curtido ? "❤️ Curtido" : "🤍 Curtir";
}

// COMENTAR PUBLICAÇÕES
function comentar() {
    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Comentário publicado: " + comentario);
    }
}

// COMPARTILHAR PUBLICAÇÃO
function compartilhar() {
    alert("Você compartilhou uma publicação da Mentoria Tech!");
}

// SALVAR PUBLICAÇÃO
function salvar(botao) {
    const salvo = botao.classList.toggle("saved");

    botao.innerText = salvo ? "🔖 Salvo" : "☆ Salvar";
}

// MENSAGEM DE BOAS-VINDAS
function boasVindas() {
    console.log("Bem-vindo ao Instagram da Mentoria Tech!");
}

boasVindas();