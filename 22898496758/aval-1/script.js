
// Sistema de curtidas
function curtir(botao) {
    let contador = botao.querySelector("span");
        let quantidade = Number(contador.textContent);

            quantidade++;

                contador.textContent = quantidade;
                    salvarCurtidas();
                    }

                    // Salvar curtidas no navegador
                    function salvarCurtidas() {
                        const curtidas = [];

                            document.querySelectorAll(".jogo button span").forEach(span => {
                                    curtidas.push(Number(span.textContent));
                                        });

                                            localStorage.setItem("curtidasGameZone",
                                                    JSON.stringify(curtidas));
                                                    }

                                                    // Recuperar curtidas salvas
                                                    function carregarCurtidas() {
                                                        const curtidas = JSON.parse(
                                                                localStorage.getItem("curtidasGameZone") || "[]"
                                                                    );

                                                                        document.querySelectorAll(".jogo button span")
                                                                                .forEach((span, indice) => {
                                                                                            span.textContent = curtidas[indice] || 0;
                                                                                                    });
                                                                                                    }

                                                                                                    // Sistema de pesquisa
                                                                                                    document.getElementById("pesquisa")
                                                                                                        .addEventListener("input", function() {

                                                                                                                const pesquisa = this.value.toLowerCase();

                                                                                                                        document.querySelectorAll(".jogo").forEach(jogo => {
                                                                                                                                    const nome = jogo.querySelector("h3")
                                                                                                                                                    .textContent.toLowerCase();

                                                                                                                                                                const descricao = jogo.querySelector("p")
                                                                                                                                                                                .textContent.toLowerCase();

                                                                                                                                                                                            jogo.style.display =
                                                                                                                                                                                                            nome.includes(pesquisa) ||
                                                                                                                                                                                                                            descricao.includes(pesquisa)
                                                                                                                                                                                                                                            ? "block" : "none";
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                        // Carregar informações ao abrir o site
                                                                                                                                                                                                                                                        window.addEventListener("DOMContentLoaded", carregarCurtidas);
                                                                                                                                                                                                                                                        