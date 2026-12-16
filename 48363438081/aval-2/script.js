// =========================================
// 1. Aguarda o carregamento completo do HTML
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    const botao = document.querySelector("button");
    const lista = document.querySelector("ul");
    const main = document.querySelector("main");

    // Cria um elemento para exibir o contador de cliques
    const contadorTexto = document.createElement("p");
    contadorTexto.id = "contador-cliques";
    contadorTexto.style.marginTop = "1rem";
    contadorTexto.style.fontWeight = "bold";
    contadorTexto.textContent = "Cliques no botão: 0";
    main.appendChild(contadorTexto);

    let cliques = 0;

    // =========================================
    // 2. Evento de clique no botão
    // =========================================
    if (botao) {
        botao.addEventListener("click", () => {
            cliques++;
            contadorTexto.textContent = `Cliques no botão: \${cliques\}`;

            // Adiciona um novo item à lista a cada clique
            if (lista) {
                const novoItem = document.createElement("li");
                novoItem.textContent = `Item dinâmico #\${cliques\} adicionado via JavaScript`;
                lista.appendChild(novoItem);
            \}

            // Alerta apenas no primeiro clique para não atrapalhar depois
            if (cliques === 1) {
                alert("Olá! O JavaScript conectou com sucesso à sua página.");
            \}
        \});
    \}
\});$0