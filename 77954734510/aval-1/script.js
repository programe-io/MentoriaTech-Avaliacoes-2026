
const menu = document.getElementById("menu");
const nav = document.querySelector("nav");

menu.addEventListener("click", () => {
    nav.classList.toggle("active");
    
    menu.textContent = nav.classList.contains("active")
        ? "✕"
        : "☰";
});

// Fechar menu ao clicar em um link
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menu.textContent = "☰";
    });
});

// Animação de entrada das seções
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".card, .sobre, .contato").forEach(item => {
    item.classList.add("reveal");
    observer.observe(item);
});
