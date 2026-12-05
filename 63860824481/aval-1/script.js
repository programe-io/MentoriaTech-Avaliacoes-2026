const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

// ABRIR E FECHAR MENU

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("ativo");

    menuBtn.textContent =
        menu.classList.contains("ativo") ? "✕" : "☰";
});

// FECHAR MENU AO CLICAR

document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("ativo");
        menuBtn.textContent = "☰";
    });
});

// ANO AUTOMÁTICO

document.getElementById("ano").textContent =
    new Date().getFullYear();

// BOTÃO VOLTAR AO TOPO

const topo = document.getElementById("topo");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        topo.classList.add("visivel");
    } else {
        topo.classList.remove("visivel");
    }
});

topo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ANIMAÇÃO DAS SEÇÕES

const elementos = document.querySelectorAll(
    ".section, .platforms, .final"
);

elementos.forEach(elemento => {
    elemento.classList.add("revelar");
});

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("mostrar");
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.12
});

elementos.forEach(elemento => {
    observador.observe(elemento);
});

// EFEITO DE CARREGAMENTO

window.addEventListener("load", () => {
    document.body.classList.add("carregado");
});