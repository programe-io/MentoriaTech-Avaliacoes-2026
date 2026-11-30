
/* =================================
   SITE DA ARIANE 💗
   Biomedicina + Maquiagem
================================= */

// 1. ATUALIZAR O ANO DO RODAPÉ

const ano = document.getElementById("ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}


// 2. ANIMAÇÕES AO ROLAR A PÁGINA

const elementos = document.querySelectorAll(
    ".section, .card, .quote, .message-box, .makeup-tip"
);

if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(
        (entradas, observer) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    observer.unobserve(entrada.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    elementos.forEach((elemento) => {
        elemento.classList.add("revelar");
        observador.observe(elemento);
    });
}


// 3. DESTACAR O LINK DA SEÇÃO ATUAL

const links = document.querySelectorAll(".nav-links a");
const secoes = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
    const observadorMenu = new IntersectionObserver(
        (entradas) => {
            entradas.forEach((entrada) => {
                if (!entrada.isIntersecting) return;

                links.forEach((link) => {
                    const ativo =
                        link.getAttribute("href") ===
                        "#" + entrada.target.id;

                    if (ativo) {
                        link.setAttribute(
                            "aria-current",
                            "location"
                        );
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            });
        },
        {
            rootMargin: "-20% 0px -60% 0px"
        }
    );

    secoes.forEach((secao) => {
        observadorMenu.observe(secao);
    });
}


// 4. CORAÇÃO DECORATIVO NA MENSAGEM

const mensagem = document.querySelector(".message-box");

if (mensagem && !mensagem.querySelector(".coracao-decorativo")) {
    const coracao = document.createElement("span");

    coracao.className = "coracao-decorativo";
    coracao.textContent = "♡";
    coracao.setAttribute("aria-hidden", "true");

    mensagem.appendChild(coracao);
}


// 5. INTERAÇÃO COM OS CARTÕES DE MAQUIAGEM

const cartoesMaquiagem = document.querySelectorAll(
    "#maquiagem .card"
);

cartoesMaquiagem.forEach((cartao) => {
    cartao.setAttribute("tabindex", "0");

    cartao.addEventListener("click", () => {
        cartao.classList.toggle("selecionado");
    });

    cartao.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            cartao.classList.toggle("selecionado");
        }
    });
});


// 6. MENSAGEM DE BOAS-VINDAS NO CONSOLE

console.log(
    "💗 Bem-vinda ao mundo da Ariane: sonhos, ciência e beleza!"
);
