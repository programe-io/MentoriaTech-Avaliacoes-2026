
/* ==========================================
   DOÇURAS GOURMET
   SISTEMA INTERATIVO
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. PESQUISA DE RECEITAS
    // ======================================

    const campoPesquisa = document.getElementById("search");
    const receitas = document.querySelectorAll(".recipe-card");
    const mensagemVazia = document.getElementById("no-results");

    campoPesquisa.addEventListener("input", () => {

        const pesquisa = campoPesquisa.value
            .toLowerCase()
            .trim();

        let quantidade = 0;

        receitas.forEach(receita => {

            const nome = receita.dataset.name || "";
            const descricao = receita.textContent.toLowerCase();

            const encontrada =
                nome.includes(pesquisa) ||
                descricao.includes(pesquisa);

            receita.style.display = encontrada ? "" : "none";

            if (encontrada) quantidade++;

        });

        mensagemVazia.hidden = quantidade !== 0;

    });


    // ======================================
    // 2. SISTEMA DE FAVORITOS
    // ======================================

    let favoritos = [];

    try {
        favoritos = JSON.parse(
            localStorage.getItem("dg-favoritos")
        ) || [];
    } catch (erro) {
        favoritos = [];
    }

    receitas.forEach(receita => {

        const nome = receita.dataset.name;
        const botao = receita.querySelector(".favorite");

        function atualizarBotao() {

            const ativo = favoritos.includes(nome);

            botao.textContent = ativo ? "♥" : "♡";

            botao.classList.toggle("active", ativo);

            botao.setAttribute(
                "aria-pressed",
                String(ativo)
            );

        }

        atualizarBotao();

        botao.addEventListener("click", () => {

            if (favoritos.includes(nome)) {

                favoritos = favoritos.filter(
                    item => item !== nome
                );

            } else {

                favoritos.push(nome);

            }

            try {
                localStorage.setItem(
                    "dg-favoritos",
                    JSON.stringify(favoritos)
                );
            } catch (erro) {
                console.warn("Não foi possível salvar os favoritos.");
            }

            atualizarBotao();

        });

    });


    // ======================================
    // 3. MODO CLARO E ESCURO
    // ======================================

    const botaoTema = document.getElementById("theme");

    let temaSalvo = "claro";

    try {
        temaSalvo = localStorage.getItem("dg-tema") || "claro";
    } catch (erro) {
        temaSalvo = "claro";
    }

    if (temaSalvo === "escuro") {
        document.body.classList.add("dark");
    }

    function atualizarTema() {

        const escuro = document.body.classList.contains("dark");

        botaoTema.textContent = escuro ? "☀️" : "🌙";

        botaoTema.setAttribute(
            "aria-label",
            escuro ? "Ativar tema claro" : "Ativar tema escuro"
        );

    }

    atualizarTema();

    botaoTema.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const escuro = document.body.classList.contains("dark");

        try {
            localStorage.setItem(
                "dg-tema",
                escuro ? "escuro" : "claro"
            );
        } catch (erro) {
            console.warn("Não foi possível salvar o tema.");
        }

        atualizarTema();

    });


    // ======================================
    // 4. CRONÔMETRO GOURMET
    // ======================================

    let segundos = 0;
    let intervalo = null;

    const relogio = document.getElementById("clock");

    const iniciar = document.getElementById("start");
    const pausar = document.getElementById("pause");
    const reiniciar = document.getElementById("reset");

    function atualizarRelogio() {

        const minutos = Math.floor(segundos / 60);
        const restantes = segundos % 60;

        relogio.textContent =
            String(minutos).padStart(2, "0") +
            ":" +
            String(restantes).padStart(2, "0");

    }

    iniciar.addEventListener("click", () => {

        if (intervalo !== null) return;

        intervalo = setInterval(() => {

            segundos++;

            atualizarRelogio();

        }, 1000);

    });

    pausar.addEventListener("click", () => {

        clearInterval(intervalo);

        intervalo = null;

    });

    reiniciar.addEventListener("click", () => {

        clearInterval(intervalo);

        intervalo = null;

        segundos = 0;

        atualizarRelogio();

    });


    // ======================================
    // 5. CHECKLIST DE INGREDIENTES
    // ======================================

    const ingredientes = document.querySelectorAll(
        ".detail-content input[type='checkbox']"
    );

    ingredientes.forEach(checkbox => {

        checkbox.addEventListener("change", () => {

            const marcados = document.querySelectorAll(
                ".detail-content input[type='checkbox']:checked"
            ).length;

            console.log(
                "Ingredientes separados: " + marcados
            );

        });

    });


    // ======================================
    // 6. BARRA DE PROGRESSO
    // ======================================

    const barra = document.getElementById("progress");

    function atualizarProgresso() {

        const alturaPagina =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const porcentagem = alturaPagina > 0
            ? (window.scrollY / alturaPagina) * 100
            : 0;

        barra.style.width =
            Math.min(100, Math.max(0, porcentagem)) + "%";

    }

    window.addEventListener("scroll", atualizarProgresso);

    window.addEventListener("resize", atualizarProgresso);

    atualizarProgresso();


    // ======================================
    // 7. NAVEGAÇÃO SUAVE
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", evento => {

            const destino = document.querySelector(
                link.getAttribute("href")
            );

            if (destino) {

                evento.preventDefault();

                destino.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.replaceState(
                    null,
                    "",
                    link.getAttribute("href")
                );

            }

        });

    });


    // ======================================
    // 8. MENSAGEM DE INICIALIZAÇÃO
    // ======================================

    console.log(
        "🍰 Doçuras Gourmet iniciado com sucesso!"
    );

});
