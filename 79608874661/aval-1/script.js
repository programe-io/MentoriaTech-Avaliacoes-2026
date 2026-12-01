// Aguarda o carregamento completo do HTML antes de executar o código
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. FUNCIONALIDADE "LER MAIS / LER MENOS" NOS POSTS
    const botoesLerMais = document.querySelectorAll(".post a");

    botoesLerMais.forEach((botao) => {
        botao.addEventListener("click", (evento) => {
            evento.preventDefault(); // Evita que a página salte para o topo
            
            const post = botao.parentElement;
            let textoExtra = post.querySelector(".texto-extra");

            // Se o texto extra ainda não existir, cria-o dinamicamente
            if (!textoExtra) {
                textoExtra = document.createElement("p");
                textoExtra.classList.add("texto-extra");
                textoExtra.textContent = " Aqui continua o conteúdo completo do artigo! Este texto foi carregado dinamicamente através de JavaScript para melhorar a experiência de leitura sem precisar de recarregar a página.";
                textoExtra.style.marginTop = "10px";
                textoExtra.style.color = "#555";
                
                // Insere o parágrafo extra logo antes do botão "Ler mais..."
                post.insertBefore(textoExtra, botao);
                botao.textContent = "Ler menos";
            } else {
                // Alterna entre mostrar e esconder o texto extra
                if (textoExtra.style.display === "none") {
                    textoExtra.style.display = "block";
                    botao.textContent = "Ler menos";
                } else {
                    textoExtra.style.display = "none";
                    botao.textContent = "Ler mais...";
                }
            }
        });
    });

    // 2. MENSAGEM INTERATIVA AO CLICAR NAS CATEGORIAS DA BARRA LATERAL
    const linksCategorias = document.querySelectorAll(".widget ul a");

    linksCategorias.forEach((link) => {
        link.addEventListener("click", (evento) => {
            evento.preventDefault();
            const categoria = link.textContent;
            alert(`A filtrar artigos pela categoria: ${categoria}`);
        });
    });

    // 3. BOTÃO DE MODO ESCURO (DARK MODE) NO CABEÇALHO
    const header = document.querySelector("header");
    const botaoTema = document.createElement("button");
    botaoTema.textContent = "🌙 Modo Escuro";
    
    // Estilização rápida do botão via JS
    botaoTema.style.marginTop = "15px";
    botaoTema.style.padding = "8px 15px";
    botaoTema.style.border = "none";
    botaoTema.style.borderRadius = "4px";
    botaoTema.style.cursor = "pointer";
    botaoTema.style.fontWeight = "bold";
    botaoTema.style.backgroundColor = "#ecf0f1";
    botaoTema.style.color = "#2c3e50";

    header.appendChild(botaoTema);

    let modoEscuro = false;

    botaoTema.addEventListener("click", () => {
        modoEscuro = !modoEscuro;
        const posts = document.querySelectorAll(".post, .widget");

        if (modoEscuro) {
            document.body.style.backgroundColor = "#1a1a2e";
            document.body.style.color = "#eaeaea";
            posts.forEach(caixa => {
                caixa.style.backgroundColor = "#16213e";
                caixa.style.color = "#eaeaea";
            });
            botaoTema.textContent = "☀️ Modo Claro";
        } else {
            document.body.style.backgroundColor = "#f4f4f9";
            document.body.style.color = "#333";
            posts.forEach(caixa => {
                caixa.style.backgroundColor = "#fff";
                caixa.style.color = "#333";
            });
            botaoTema.textContent = "🌙 Modo Escuro";
        }
    });

});