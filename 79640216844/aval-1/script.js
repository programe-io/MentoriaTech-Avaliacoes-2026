
// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", () => {
    alert("Bem-vindo ao Blog do Pedro Henrique!");
});

// ATUALIZAR ANO AUTOMATICAMENTE
const rodape = document.querySelector("footer p");

if (rodape) {
    rodape.textContent =
        `© ${new Date().getFullYear()} - Blog do Pedro Henrique | Todos os direitos reservados.`;
}

// ANIMAÇÃO DAS SEÇÕES
const secoes = document.querySelectorAll("section");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("aparecer");
        }
    });
}, {
    threshold: 0.15
});

secoes.forEach((secao) => {
    observador.observe(secao);
});

// BOTÃO VOLTAR AO TOPO
const botaoTopo = document.createElement("button");

botaoTopo.textContent = "↑";
botaoTopo.id = "botaoTopo";

document.body.appendChild(botaoTopo);

botaoTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// MOSTRAR BOTÃO AO ROLAR A PÁGINA
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        botaoTopo.style.display = "block";
    } else {
        botaoTopo.style.display = "none";
    }
});

// DESTAQUE NO MENU
const links = document.querySelectorAll("nav a");

links.forEach((link) => {
    link.addEventListener("click", () => {
        links.forEach((item) => {
            item.classList.remove("ativo");
        });

        link.classList.add("ativo");
    });
});
