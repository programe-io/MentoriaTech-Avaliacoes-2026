
let documentos = JSON.parse(
    localStorage.getItem("documentos")) || [];

    function atualizarDocumentos() {
        const lista = document.getElementById("lista-documentos");
            const contador = document.getElementById("total-documentos");

                lista.innerHTML = "";

                    documentos.forEach((documento, index) => {
                            const item = document.createElement("li");

                                    const titulo = document.createElement("strong");
                                            titulo.textContent = documento.nome;

                                                    const descricao = document.createElement("p");
                                                            descricao.textContent = documento.descricao;

                                                                    const botao = document.createElement("button");
                                                                            botao.textContent = "Excluir";

                                                                                    botao.onclick = function() {
                                                                                                excluirDocumento(index);
                                                                                                        };

                                                                                                                item.appendChild(titulo);
                                                                                                                        item.appendChild(descricao);
                                                                                                                                item.appendChild(botao);

                                                                                                                                        lista.appendChild(item);
                                                                                                                                            });

                                                                                                                                                contador.textContent = documentos.length;

                                                                                                                                                    localStorage.setItem(
                                                                                                                                                            "documentos",
                                                                                                                                                                    JSON.stringify(documentos)
                                                                                                                                                                        );
                                                                                                                                                                        }

                                                                                                                                                                        function adicionarDocumento() {
                                                                                                                                                                            const nome = document.getElementById("nomeDocumento").value.trim();
                                                                                                                                                                                const descricao = document.getElementById("descricao").value.trim();

                                                                                                                                                                                    if (nome === "" || descricao === "") {
                                                                                                                                                                                            alert("Preencha todos os campos!");
                                                                                                                                                                                                    return;
                                                                                                                                                                                                        }

                                                                                                                                                                                                            documentos.push({
                                                                                                                                                                                                                    nome: nome,
                                                                                                                                                                                                                            descricao: descricao
                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                    document.getElementById("nomeDocumento").value = "";
                                                                                                                                                                                                                                        document.getElementById("descricao").value = "";

                                                                                                                                                                                                                                            atualizarDocumentos();

                                                                                                                                                                                                                                                alert("Documento cadastrado com sucesso!");
                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                function excluirDocumento(index) {
                                                                                                                                                                                                                                                    if (confirm("Deseja excluir este documento?")) {
                                                                                                                                                                                                                                                            documentos.splice(index, 1);
                                                                                                                                                                                                                                                                    atualizarDocumentos();
                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        // Pesquisa de documentos
                                                                                                                                                                                                                                                                        document.getElementById("search").addEventListener("input", function() {
                                                                                                                                                                                                                                                                            const pesquisa = this.value.toLowerCase();

                                                                                                                                                                                                                                                                                document.querySelectorAll("#lista-documentos li").forEach(item => {
                                                                                                                                                                                                                                                                                        item.style.display = item.textContent.toLowerCase().includes(pesquisa)
                                                                                                                                                                                                                                                                                                    ? "block"
                                                                                                                                                                                                                                                                                                                : "none";
                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                    // Inicialização
                                                                                                                                                                                                                                                                                                                    atualizarDocumentos();
                                                                                                                                                                                                                                                                                                                    