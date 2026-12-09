
let produtos = [];
let editando = -1;

function salvar() {
    let nome = document.getElementById("nome").value;
        let quantidade = document.getElementById("quantidade").value;

            if (nome === "" || quantidade === "" || Number(quantidade) < 0) {
                    alert("Preencha os campos corretamente!");
                            return;
                                }

                                    let produto = {
                                            nome: nome,
                                                    quantidade: quantidade
                                                        };

                                                            if (editando === -1) {
                                                                    produtos.push(produto);
                                                                        } else {
                                                                                produtos[editando] = produto;
                                                                                        editando = -1;
                                                                                            }

                                                                                                document.getElementById("nome").value = "";
                                                                                                    document.getElementById("quantidade").value = "";

                                                                                                        listar();
                                                                                                        }

                                                                                                        function listar() {
                                                                                                            let lista = document.getElementById("lista");
                                                                                                                lista.innerHTML = "";

                                                                                                                    produtos.forEach((produto, i) => {
                                                                                                                            let item = document.createElement("li");

                                                                                                                                    item.textContent = produto.nome + 
                                                                                                                                                " - Quantidade: " + produto.quantidade + " ";

                                                                                                                                                        let editar = document.createElement("button");
                                                                                                                                                                editar.textContent = "Editar";
                                                                                                                                                                        editar.onclick = function() {
                                                                                                                                                                                    document.getElementById("nome").value = produto.nome;
                                                                                                                                                                                                document.getElementById("quantidade").value = produto.quantidade;
                                                                                                                                                                                                            editando = i;
                                                                                                                                                                                                                    };

                                                                                                                                                                                                                            let excluir = document.createElement("button");
                                                                                                                                                                                                                                    excluir.textContent = "Excluir";
                                                                                                                                                                                                                                            excluir.onclick = function() {
                                                                                                                                                                                                                                                        produtos.splice(i, 1);
                                                                                                                                                                                                                                                                    listar();
                                                                                                                                                                                                                                                                            };

                                                                                                                                                                                                                                                                                    item.appendChild(editar);
                                                                                                                                                                                                                                                                                            item.appendChild(excluir);
                                                                                                                                                                                                                                                                                                    lista.appendChild(item);
                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                        