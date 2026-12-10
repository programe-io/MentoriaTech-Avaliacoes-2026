
/* ==========================================
   DOÇURAS GOURMET
   JAVASCRIPT - LIVRO DIGITAL INTERATIVO
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. FAVORITAR RECEITAS
    // ======================================

    const receitas = document.querySelectorAll(".receita");

    let favoritos = [];

    try {
        favoritos = JSON.parse(
            localStorage.getItem("docurasFavoritos")
        ) || [];
    } catch (erro) {
        favoritos = [];
    }

    receitas.forEach(receita => {

        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "botao-favorito";

        const nome = receita.querySelector("h3")?.textContent.trim();

        function atualizarBotao() {
            const ativo = favoritos.includes(nome);

            botao.textContent = ativo
                ? "♥ Favoritado"
                : "♡ Favoritar";

            botao.classList.toggle("ativo", ativo);
            botao.setAttribute("aria-pressed", ativo);
        }

        atualizarBotao();

        botao.addEventListener("click", () => {

            if (favoritos.includes(nome)) {
                favoritos = favoritos.filter(item => item !== nome);
            } else {
                favoritos.push(nome);
            }

            try {
                localStorage.setItem(
                    "docurasFavoritos",
                    JSON.stringify(favoritos)
                );
            } catch (erro) {
                console.warn("Não foi possível salvar os favoritos.");
            }

            atualizarBotao();

        });

        receita.appendChild(botao);

    });


    // ======================================
    // 2. PESQUISA DE RECEITAS
    // ======================================

    const secaoReceitas = document.querySelector("#receitas");

    if (secaoReceitas) {

        const titulo = secaoReceitas.querySelector("h2");

        const campoBusca = document.createElement("input");

        campoBusca.type = "search";
        campoBusca.placeholder = "🔎 Buscar uma receita...";
        campoBusca.className = "campo-busca";
        campoBusca.setAttribute("aria-label", "Buscar receitas");

        titulo.insertAdjacentElement("afterend", campoBusca);

        campoBusca.addEventListener("input", () => {

            const pesquisa = campoBusca.value
                .toLowerCase()
                .trim();

            receitas.forEach(receita => {

                const conteudo = receita.textContent.toLowerCase();

                receita.style.display =
                    conteudo.includes(pesquisa) ? "" : "none";

            });

        });

    }


    // ======================================
    // 3. CHECKLIST DE INGREDIENTES
    // ======================================

    const listasIngredientes = document.querySelectorAll(
        "#receita-bolo ul, #receita-brigadeiro ul, #receita-torta ul"
    );

    listasIngredientes.forEach(lista => {

        lista.querySelectorAll("li").forEach(item => {

            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.className = "ingrediente-checkbox";

            const texto = item.textContent.trim();

            checkbox.setAttribute(
                "aria-label",
                "Marcar ingrediente: " + texto
            );

            item.prepend(checkbox);

            checkbox.addEventListener("change", () => {

                item.classList.toggle(
                    "ingrediente-separado",
                    checkbox.checked
                );

            });

        });

    });


    // ======================================
    // 4. ABRIR E FECHAR RECEITAS
    // ======================================

    const secoesReceitas = [
        "#receita-bolo",
        "#receita-brigadeiro",
        "#receita-torta"
    ];

    secoesReceitas.forEach(seletor => {

        const secao = document.querySelector(seletor);

        if (!secao) return;

        const titulo = secao.querySelector("h2");

        if (!titulo) return;

        const conteudo = document.createElement("div");

        conteudo.className = "conteudo-receita";

        while (titulo.nextElementSibling) {
            conteudo.appendChild(titulo.nextElementSibling);
        }

        secao.appendChild(conteudo);

        const botao = document.createElement("button");

        botao.type = "button";
        botao.textContent = "Ocultar receita";
        botao.className = "botao-abrir";

        titulo.insertAdjacentElement("afterend", botao);

        botao.setAttribute("aria-expanded", "true");

        botao.addEventListener("click", () => {

            const fechado = conteudo.classList.toggle("fechado");

            botao.textContent = fechado
                ? "Ver receita"
                : "Ocultar receita";

            botao.setAttribute(
                "aria-expanded",
                String(!fechado)
            );

        });

    });


    // ======================================
    // 5. CRONÔMETRO DE PREPARO
    // ======================================

    const main = document.querySelector("main");

    if (main) {

        const cronometro = document.createElement("section");

        cronometro.className = "cronometro";

        cronometro.innerHTML = `
            <h2>⏱️ Cronômetro Gourmet</h2>

            <div id="tempo" aria-live="polite">00:00</div>

            <div class="botoes-cronometro">
                <button type="button" id="iniciar">Iniciar</button>
                <button type="button" id="pausar">Pausar</button>
                <button type="button" id="reiniciar">Reiniciar</button>
            </div>
        `;

        main.appendChild(cronometro);

        let segundos = 0;
        let intervalo = null;

        const displayTempo = cronometro.querySelector("#tempo");

        function atualizarTempo() {

            const minutos = Math.floor(segundos / 60);
            const resto = segundos % 60;

            displayTempo.textContent =
                String(minutos).padStart(2, "0") + ":" +
                String(resto).padStart(2, "0");

        }

        cronometro.querySelector("#iniciar").addEventListener("click", () => {

            if (intervalo !== null) return;

            intervalo = setInterval(() => {

                segundos++;
                atualizarTempo();

            }, 1000);

        });

        cronometro.querySelector("#pausar").addEventListener("click", () => {

            clearInterval(intervalo);
            intervalo = null;

        });

        cronometro.querySelector("#reiniciar").addEventListener("click", () => {

            clearInterval(intervalo);
            intervalo = null;

            segundos = 0;
            atualizarTempo();

        });

    }


    // ======================================
    // 6. MODO ESCURO
    // ======================================

    const botaoTema = document.createElement("button");

    botaoTema.type = "button";
    botaoTema.className = "botao-tema";
    botaoTema.setAttribute("aria-label", "Alternar tema");

    document.body.appendChild(botaoTema);

    let temaSalvo = "claro";

    try {
        temaSalvo = localStorage.getItem("docurasTema") || "claro";
    } catch (erro) {
        temaSalvo = "claro";
    }

    function atualizarTema() {

        const escuro = document.body.classList.contains("tema-escuro");

        botaoTema.textContent = escuro ? "☀️" : "🌙";

        botaoTema.setAttribute(
            "aria-label",
            escuro ? "Ativar tema claro" : "Ativar tema escuro"
        );

    }

    if (temaSalvo === "escuro") {
        document.body.classList.add("tema-escuro");
    }

    atualizarTema();

    botaoTema.addEventListener("click", () => {

        document.body.classList.toggle("tema-escuro");

        const escuro = document.body.classList.contains("tema-escuro");

        try {
            localStorage.setItem(
                "docurasTema",
                escuro ? "escuro" : "claro"
            );
        } catch (erro) {
            console.warn("Não foi possível salvar o tema.");
        }

        atualizarTema();

    });


    // ======================================
    // 7. BARRA DE PROGRESSO
    // ======================================

    const barra = document.createElement("div");

    barra.className = "barra-progresso";

    barra.innerHTML = `
        <div class="progresso-preenchido"></div>
    `;

    document.body.prepend(barra);

    const preenchimento = barra.querySelector(
        ".progresso-preenchido"
    );

    function atualizarProgresso() {

        const alturaTotal =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progresso = alturaTotal > 0
            ? (window.scrollY / alturaTotal) * 100
            : 0;

        preenchimento.style.width =
            Math.min(100, Math.max(0, progresso)) + "%";

    }

    window.addEventListener("scroll", atualizarProgresso);
    window.addEventListener("resize", atualizarProgresso);

    atualizarProgresso();


    // ======================================
    // 8. MENSAGEM DE BOAS-VINDAS
    // ======================================

    console.log("🍰 Bem-vindo ao Doçuras Gourmet!");

});
