
// Elementos principais
const searchInput = document.getElementById("search");
const cards = document.querySelectorAll(".card");
const menuLinks = document.querySelectorAll(".sidebar a");

// Pesquisa de informações
if (searchInput) {
    searchInput.addEventListener("input", function () {
            const pesquisa = this.value.toLowerCase();

                    cards.forEach(card => {
                                const conteudo = card.textContent.toLowerCase();

                                            card.style.display = conteudo.includes(pesquisa)
                                                            ? "block"
                                                                            : "none";
                                                                                    });
                                                                                        });
                                                                                        }

                                                                                        // Navegação do menu
                                                                                        menuLinks.forEach(link => {
                                                                                            link.addEventListener("click", function () {
                                                                                                    menuLinks.forEach(item => {
                                                                                                                item.classList.remove("ativo");
                                                                                                                        });

                                                                                                                                this.classList.add("ativo");
                                                                                                                                    });
                                                                                                                                    });

                                                                                                                                    // Adicionar documentos
                                                                                                                                    function adicionarDocumento() {
                                                                                                                                        const nome = prompt("Digite o nome do documento:");

                                                                                                                                            if (nome && nome.trim() !== "") {
                                                                                                                                                    const lista = document.getElementById("lista-documentos");

                                                                                                                                                            const item = document.createElement("li");
                                                                                                                                                                    item.textContent = nome;

                                                                                                                                                                            lista.appendChild(item);

                                                                                                                                                                                    atualizarContador();
                                                                                                                                                                                        }
                                                                                                                                                                                        }

                                                                                                                                                                                        // Atualizar contador
                                                                                                                                                                                        function atualizarContador() {
                                                                                                                                                                                            const lista = document.getElementById("lista-documentos");
                                                                                                                                                                                                const contador = document.getElementById("total-documentos");

                                                                                                                                                                                                    if (lista && contador) {
                                                                                                                                                                                                            contador.textContent = lista.children.length;
                                                                                                                                                                                                                }
                                                                                                                                                                                                                }

                                                                                                                                                                                                                // Mensagem de boas-vindas
                                                                                                                                                                                                                function boasVindas() {
                                                                                                                                                                                                                    alert("Bem-vindo à Plataforma Base Técnica!");
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    atualizarContador();
                                                                                                                                                                                                                    