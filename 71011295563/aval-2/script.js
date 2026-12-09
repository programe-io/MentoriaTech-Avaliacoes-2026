
// Abrir e fechar o menu
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");

    menuBtn.textContent = menu.classList.contains("active")
        ? "✕"
        : "☰";
});

// Fechar o menu ao clicar em um link
document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Alternar tema claro e escuro
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Mensagem no console
console.log("Bem-vindo ao portfólio de Valina Rosendo!");
