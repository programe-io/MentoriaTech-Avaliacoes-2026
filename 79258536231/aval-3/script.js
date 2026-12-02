/* ===================================================
   Script Principal - Blog Brilho & Rocha (Pedras)
   Autora: Mannuella Aparecida
   =================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mensagem de boas-vindas no console e atualização automática do ano no rodapé
    const autora = "Mannuella Aparecida";
    console.log(`Bem-vindo(a) ao blog Brilho & Rocha, criado por ${autora}!`);

    const footerAno = document.getElementById("ano-atual");
    if (footerAno) {
        footerAno.textContent = new Date().getFullYear();
    }

    // 2. Sistema de Curtidas nos Artigos sobre Pedras
    const botoesCurtir = document.querySelectorAll(".btn-like");
    botoesCurtir.forEach((botao) => {
        let curtido = false;
        const contador = botao.querySelector(".like-count");

        botao.addEventListener("click", () => {
            let total = parseInt(contador.textContent);
            if (!curtido) {
                total++;
                curtido = true;
                botao.classList.add("curtido");
            } else {
                total--;
                curtido = false;
                botao.classList.remove("curtido");
            }
            contador.textContent = total;
        });
    });

    // 3. Expandir / Recolher "Ler artigo completo"
    const botoesLerMais = document.querySelectorAll(".read-more");
    botoesLerMais.forEach((link) => {
        link.addEventListener("click", (evento) => {
            evento.preventDefault();
            const post = link.closest(".post");
            const textoExtra = post.querySelector(".texto-completo");

            if (textoExtra.style.display === "none" || textoExtra.style.display === "") {
                textoExtra.style.display = "block";
                link.textContent = "Mostrar menos ↑";
            } else {
                textoExtra.style.display = "none";
                link.textContent = "Ler artigo completo →";
            }
        });
    });

    // 4. Filtro de Pedras na Lista Lateral
    const campoBusca = document.getElementById("busca-pedra");
    const itensPedras = document.querySelectorAll("#lista-pedras li");

    if (campoBusca) {
        campoBusca.addEventListener("input", () => {
            const termo = campoBusca.value.toLowerCase();
            itensPedras.forEach((item) => {
                const textoPedra = item.textContent.toLowerCase();
                item.style.display = textoPedra.includes(termo) ? "block" : "none";
            });
        });
    }

    // 5. Adicionar nova pedra à lista de destaques
    const formPedra = document.getElementById("form-pedra");
    const inputNovaPedra = document.getElementById("nova-pedra");
    const listaPedras = document.getElementById("lista-pedras");

    if (formPedra) {
        formPedra.addEventListener("submit", (evento) => {
            evento.preventDefault();
            const nomePedra = inputNovaPedra.value.trim();

            if (nomePedra !== "") {
                const novoItem = document.createElement("li");
                novoItem.textContent = `💎 ${nomePedra} (Adicionada)`;
                listaPedras.appendChild(novoItem);
                inputNovaPedra.value = "";
            }
        });
    }
});
