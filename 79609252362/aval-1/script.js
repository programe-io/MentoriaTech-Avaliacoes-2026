// Aguarda o carregamento completo do documento HTML
document.addEventListener("DOMContentLoaded", function () {
    console.log("O JavaScript do Meu Blog foi carregado com sucesso!");

    // Exemplo 1: Mensagem de boas-vindas interativa no console (ou pode ser um alert)
    const tituloBlog = document.querySelector("header h1");
    if (tituloBlog) {
        tituloBlog.addEventListener("click", function () {
            alert("Bem-vindo ao meu blog de desenvolvimento web!");
        });
    }

    // Exemplo 2: Sistema dinâmico de curtidas nos artigos
    const posts = document.querySelectorAll(".post");

    posts.forEach((post, index) => {
        // Cria um botão de curtida dinamicamente para cada post
        const botaoCurtir = document.createElement("button");
        botaoCurtir.innerText = "❤️ Curtir (0)";
        botaoCurtir.classList.add("btn-curtir");
        
        // Estilo simples direto pelo JS para o botão
        botaoCurtir.style.marginTop = "10px";
        botaoCurtir.style.padding = "6px 12px";
        botaoCurtir.style.cursor = "pointer";
        botaoCurtir.style.border = "none";
        botaoCurtir.style.borderRadius = "4px";
        botaoCurtir.style.backgroundColor = "#e74c3c";
        botaoCurtir.style.color = "#ffffff";
        botaoCurtir.style.fontWeight = "bold";

        let contadorCurtidas = 0;

        // Evento de clique para incrementar as curtidas
        botaoCurtir.addEventListener("click", function () {
            contadorCurtidas++;
            botaoCurtir.innerText = `❤️ Curtir (${contadorCurtidas})`;
        });

        // Adiciona o botão dentro do artigo correspondente
        post.appendChild(botaoCurtir);
    });
});