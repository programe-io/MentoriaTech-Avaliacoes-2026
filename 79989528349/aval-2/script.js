/* =====================================
   INSTAGRAM FICTÍCIO - GUSTAVO MIRANDA
===================================== */

// VARIÁVEIS
let seguindo = false;
let seguidores = 2450;

// BOTÃO SEGUIR
function seguir() {

    const botao = document.querySelector(".follow");

    seguindo = !seguindo;

    if (seguindo) {
        seguidores++;

        botao.innerText = "Seguindo";
        botao.style.background = "#efefef";
        botao.style.color = "#262626";

    } else {
        seguidores--;

        botao.innerText = "Seguir";
        botao.style.background = "#0095f6";
        botao.style.color = "white";
    }

    atualizarSeguidores();
}

// ATUALIZAR SEGUIDORES
function atualizarSeguidores() {

    const contador = document.querySelector(".stats div:nth-child(2) strong");

    contador.innerText = seguidores.toLocaleString("pt-BR");
}

// CURTIR PUBLICAÇÃO
function curtir(botao) {

    const curtido = botao.classList.toggle("liked");

    if (curtido) {
        botao.innerText = "❤️ Curtido";
    } else {
        botao.innerText = "🤍 Curtir";
    }
}

// COMENTAR
function comentar() {

    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {

        alert("Comentário publicado com sucesso!");

        console.log("Comentário:", comentario);
    }
}

// COMPARTILHAR
function compartilhar() {

    if (navigator.share) {

        navigator.share({
            title: "Gustavo Miranda",
            text: "Confira este perfil fictício!",
            url: window.location.href
        });

    } else {

        alert("Compartilhamento não disponível neste navegador.");
    }
}

// SALVAR PUBLICAÇÃO
function salvar(botao) {

    const salvo = botao.classList.toggle("saved");

    botao.innerText = salvo ? "🔖 Salvo" : "☆ Salvar";
}

// BOTÃO DE MENSAGEM
function mensagem() {

    const texto = prompt("Digite sua mensagem para Gustavo:");

    if (texto && texto.trim() !== "") {

        alert("Mensagem demonstrativa enviada!");

        console.log("Mensagem:", texto);
    }
}

// BOTÃO DE ADICIONAR
function adicionar() {

    alert("Você abriu a opção de adicionar conteúdo!");
}

// INTERAÇÃO COM OS DESTAQUES
document.querySelectorAll(".highlight").forEach((item) => {

    item.addEventListener("click", () => {

        const nome = item.querySelector("span").innerText;

        alert("Destaque selecionado: " + nome);

    });

});

// INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", () => {

    console.log("Instagram de Gustavo Miranda iniciado!");

});