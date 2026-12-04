// 🌸 JAVASCRIPT DO MEU BLOG 🌸

// Mensagem de boas-vindas
window.addEventListener("load", function() {
    alert("Bem-vindo(a) ao meu blog! 💗");
});

// Menu de navegação
function abrirMenu() {
    const menu = document.querySelector("nav");

    menu.classList.toggle("ativo");
}

// Curtidas nas publicações
function curtir() {
    let curtidas = document.getElementById("curtidas");

    let total = Number(curtidas.textContent);
    total++;

    curtidas.textContent = total;
}

// Mudar a cor de fundo
function mudarTema() {
    document.body.classList.toggle("tema-escuro");
}

// Mostrar data atual
function mostrarData() {
    const data = new Date();

    document.getElementById("data").textContent =
        data.toLocaleDateString("pt-BR");
}