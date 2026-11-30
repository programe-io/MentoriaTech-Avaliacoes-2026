
/* ==========================
   SITE DA ARIANE 💗
   JavaScript
========================== */

// 1. ATUALIZAR O ANO DO RODAPÉ

const ano = document.getElementById("ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}


// 2. ANIMAÇÃO DAS SEÇÕES AO ROLAR A PÁGINA

const elementos = document.querySelectorAll(
    ".section, .card, .quote, .message-box"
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
            threshold: 0.15
        }
    );

    elementos.forEach((elemento) => {
        elemento.classList.add("revelar");
        observador.observe(elemento);
    });
}


// 3. DESTACAR O LINK DA SEÇÃO ATUAL

const links = document.querySelectorAll(".nav-links a");

const secoes = document.querySelectorAll(
    "main section[id]"
);

if ("IntersectionObserver" in window) {
    const observadorMenu = new IntersectionObserver(
        (entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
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
                }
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


// 4. CORAÇÕES FLUTUANTES

const mensagem = document.querySelector(".message-box");

if (mensagem) {
    const coracao = document.createElement("span");

    coracao.className = "coracao-decorativo";
    coracao.textContent = "♡";
    coracao.setAttribute("aria-hidden", "true");

    mensagem.appendChild(coracao);
}


// 5. MENSAGEM NO CONSOLE

console.log(
    "💗 Bem-vinda ao site da Ariane, futura biomédica!"
);
