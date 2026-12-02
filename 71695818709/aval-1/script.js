// ==========================================
// MENU RESPONSIVO
// ==========================================

const menuToggle = document.querySelector(
    ".menu-toggle, #menu-toggle"
);

const navLinks = document.querySelector(
    ".nav-links, #nav-links"
);

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active");

        const aberto = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", aberto);
    });
}

// Fechar o menu ao clicar em um link
document.querySelectorAll(".nav-links a, #nav-links a")
    .forEach(link => {
        link.addEventListener("click", () => {
            navLinks?.classList.remove("active");
            menuToggle?.classList.remove("active");
            menuToggle?.setAttribute("aria-expanded", "false");
        });
    });


// ==========================================
// NAVEGAÇÃO SUAVE
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const destino = document.querySelector(
            this.getAttribute("href")
        );

        if (destino) {
            event.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// ==========================================
// ANIMAÇÕES AO ROLAR A PÁGINA
// ==========================================

const elementos = document.querySelectorAll(
    ".reveal, .fade-in, .animate"
);

const observador = new IntersectionObserver(
    (entradas, observer) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");

                observer.unobserve(entrada.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

elementos.forEach(elemento => {
    observador.observe(elemento);
});


// ==========================================
// GALERIA DE FOTOS
// ==========================================

const imagens = document.querySelectorAll(
    ".gallery img, .galeria img"
);

imagens.forEach(imagem => {
    imagem.addEventListener("click", () => {
        abrirImagem(imagem.src, imagem.alt);
    });
});

function abrirImagem(src, descricao) {
    const lightbox = document.createElement("div");

    lightbox.classList.add("lightbox");

    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="Fechar">
                &times;
            </button>

            <img src="${src}" alt="${descricao}">
            <p>${descricao}</p>
        </div>
    `;

    document.body.appendChild(lightbox);

    document.body.style.overflow = "hidden";

    lightbox.querySelector(".lightbox-close")
        .addEventListener("click", fecharImagem);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            fecharImagem();
        }
    });

    function fecharImagem() {
        lightbox.remove();
        document.body.style.overflow = "";
    }

    document.addEventListener("keydown", function esc(event) {
        if (event.key === "Escape") {
            fecharImagem();
            document.removeEventListener("keydown", esc);
        }
    });
}


// ==========================================
// ANO AUTOMÁTICO NO RODAPÉ
// ==========================================

const ano = document.querySelector("#ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}


// ==========================================
// BOTÃO VOLTAR AO TOPO
// ==========================================

const voltarTopo = document.querySelector(
    "#voltar-topo, .voltar-topo"
);

if (voltarTopo) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            voltarTopo.classList.add("show");
        } else {
            voltarTopo.classList.remove("show");
        }
    });

    voltarTopo.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

console.log(
    "Site CETI Gercílio de Castro Macedo carregado com sucesso!"
);