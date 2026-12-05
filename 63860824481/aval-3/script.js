// MENU PARA CELULAR

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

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

// ANO AUTOMÁTICO NO RODAPÉ

document.getElementById("ano").textContent =
    new Date().getFullYear();

// BOTÃO VOLTAR AO TOPO

const botaoTopo = document.getElementById("topo");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        botaoTopo.classList.add("visivel");
    } else {
        botaoTopo.classList.remove("visivel");
    }
});

botaoTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ANIMAÇÃO DAS SEÇÕES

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

document.querySelectorAll(".section").forEach(secao => {
    observador.observe(secao);
});