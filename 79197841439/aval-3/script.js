
let seguindo = false;

function seguirPerfil() {

    const botao = document.getElementById("seguir");

    if (seguindo === false) {
        seguindo = true;
        botao.textContent = "💖 Seguindo";
        alert("Você começou a seguir Lady Gaga! 💋");
    } else {
        seguindo = false;
        botao.textContent = "💜 Seguir";
        alert("Você deixou de seguir Lady Gaga!");
    }
}

function curtirPerfil() {
    alert("❤️ Você curtiu o perfil da Lady Gaga! #SouLinda 💅✨");
}
