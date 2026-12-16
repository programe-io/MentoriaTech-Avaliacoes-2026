
let produtos = [];

function adicionarProduto() {
    const nome = document.getElementById("nome").value;
        const quantidade = Number(document.getElementById("quantidade").value);
            const preco = Number(document.getElementById("preco").value);

                if (nome.trim() === "" || quantidade <= 0 || preco < 0 ||
                        document.getElementById("quantidade").value === "" ||
                                document.getElementById("preco").value === "") {
                                        alert("Preencha os campos corretamente!");
                                                return;
                                                    }

                                                        produtos.push({
                                                                nome: nome,
                                                                        quantidade: quantidade,
                                                                                preco: preco
                                                                                    });

                                                                                        mostrarProdutos();

                                                                                            document.getElementById("nome").value = "";
                                                                                                document.getElementById("quantidade").value = "";
                                                                                                    document.getElementById("preco").value = "";
                                                                                                    }

                                                                                                    function mostrarProdutos() {
                                                                                                        const lista = document.getElementById("listaProdutos");

                                                                                                            lista.innerHTML = "";

                                                                                                                produtos.forEach((produto, index) => {
                                                                                                                        lista.innerHTML += `
                                                                                                                                    <tr>
                                                                                                                                                    <td>${produto.nome}</td>
                                                                                                                                                                    <td>${produto.quantidade}</td>
                                                                                                                                                                                    <td>R$ ${produto.preco.toFixed(2)}</td>
                                                                                                                                                                                                    <td>
                                                                                                                                                                                                                        <button onclick="entrada(${index})">+</button>
                                                                                                                                                                                                                                            <button onclick="saida(${index})">-</button>
                                                                                                                                                                                                                                                                <button class="excluir"
                                                                                                                                                                                                                                                                                    onclick="excluirProduto(${index})">
                                                                                                                                                                                                                                                                                                        Excluir
                                                                                                                                                                                                                                                                                                                            </button>
                                                                                                                                                                                                                                                                                                                                            </td>
                                                                                                                                                                                                                                                                                                                                                        </tr>
                                                                                                                                                                                                                                                                                                                                                                `;
                                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                    function entrada(index) {
                                                                                                                                                                                                                                                                                                                                                                        produtos[index].quantidade++;
                                                                                                                                                                                                                                                                                                                                                                            mostrarProdutos();
                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                            function saida(index) {
                                                                                                                                                                                                                                                                                                                                                                                if (produtos[index].quantidade > 0) {
                                                                                                                                                                                                                                                                                                                                                                                        produtos[index].quantidade--;
                                                                                                                                                                                                                                                                                                                                                                                                mostrarProdutos();
                                                                                                                                                                                                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                                                                                                                                                                                                            alert("Estoque vazio!");
                                                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                                                                function excluirProduto(index) {
                                                                                                                                                                                                                                                                                                                                                                                                                    produtos.splice(index, 1);
                                                                                                                                                                                                                                                                                                                                                                                                                        mostrarProdutos();
                                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                                        