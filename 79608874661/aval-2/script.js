// Aguarda o carregamento completo do HTML
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Funcionalidade para o botão "Ler mais" expandir um texto de exemplo
    const botoesLerMais = document.querySelectorAll(".post a");

    botoesLerMais.forEach((botao) => {
        botao.addEventListener("click", (evento) => {
            evento.preventDefault(); // Evita que a página salte para o topo
            
            const post = botao.parentElement;
            let textoExtra = post.querySelector(".texto-extra");

            if (!textoExtra) {
                // Cria um parágrafo extra se ele ainda não existir
                textoExtra = document.createElement("p");
                textoExtra.classList.add("texto-extra");
                textoExtra.textContent = " Este é o conteúdo completo do artigo que foi carregado dinamicamente através do JavaScript! Com isto, o utilizador consegue ler mais detalhes sem precisar de recarregar a página.";
                textoExtra.style.marginTop = "10px";
                textoExtra.style.color = "#555";
                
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

    // 2. Alerta interativo ao clicar nas categorias da barra lateral
    const linksCategorias = document.querySelectorAll(".widget ul a");

    linksCategorias.forEach((link) => {
        link.addEventListener("click", (evento) => {
            evento.preventDefault();
            const categoria = link.textContent;
            alert(`A filtrar artigos pela categoria: ${categoria}`);
        });
    });

});