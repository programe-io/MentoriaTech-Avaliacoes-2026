
function gerarArvore() {
    const codigo = document.getElementById("codigo").value;

        const parser = new DOMParser();

            const documento = parser.parseFromString(
                    codigo,
                            "text/html"
                                );

                                    function criarArvore(elemento) {
                                            const lista = document.createElement("ul");

                                                    for (const filho of elemento.children) {
                                                                const item = document.createElement("li");

                                                                            const nome = document.createElement("span");

                                                                                        nome.className = "elemento";
                                                                                                    nome.textContent = "<" + filho.tagName.toLowerCase() + ">";

                                                                                                                item.appendChild(nome);

                                                                                                                            if (filho.children.length > 0) {
                                                                                                                                            item.appendChild(criarArvore(filho));
                                                                                                                                                        }

                                                                                                                                                                    lista.appendChild(item);
                                                                                                                                                                            }

                                                                                                                                                                                    return lista;
                                                                                                                                                                                        }

                                                                                                                                                                                            const resultado = document.getElementById("resultado");

                                                                                                                                                                                                resultado.innerHTML = "";

                                                                                                                                                                                                    const arvore = criarArvore(documento.documentElement);

                                                                                                                                                                                                        const raiz = document.createElement("div");
                                                                                                                                                                                                            raiz.innerHTML = "<strong>DOCUMENTO</strong>";

                                                                                                                                                                                                                resultado.appendChild(raiz);
                                                                                                                                                                                                                    resultado.appendChild(arvore);
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    document.addEventListener("DOMContentLoaded", function() {
                                                                                                                                                                                                                        document.getElementById("atualizar")
                                                                                                                                                                                                                                .addEventListener("click", gerarArvore);

                                                                                                                                                                                                                                    gerarArvore();
                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                    