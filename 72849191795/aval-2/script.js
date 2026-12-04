
let produtos = [];

function cadastrarProduto() {
    let codigo = document.getElementById("codigo").value;
        let descricao = document.getElementById("descricao").value;
            let quantidade = Number(document.getElementById("quantidade").value);
                let valor = Number(document.getElementById("valor").value);

                    if (!codigo || !descricao || quantidade < 0 || !document.getElementById("quantidade").value || valor < 0 || !document.getElementById("valor").value) {
                            alert("Preencha todos os campos corretamente!");
                                    return;
                                        }

                                            if (produtos.some(p => p.codigo === codigo)) {
                                                    alert("Esse código já está cadastrado!");
                                                            return;
                                                                }

                                                                    produtos.push({
                                                                            codigo,
                                                                                    descricao,
                                                                                            quantidade,
                                                                                                    valor
                                                                                                        });

                                                                                                            listarProdutos();

                                                                                                                document.querySelectorAll("input").forEach(input => input.value = "");
                                                                                                                }

                                                                                                                function listarProdutos() {
                                                                                                                    let lista = document.getElementById("lista");

                                                                                                                        lista.innerHTML = "";

                                                                                                                            produtos.forEach((produto, index) => {
                                                                                                                                    lista.innerHTML += `
                                                                                                                                                <div class="produto">
                                                                                                                                                                <h3>${produto.descricao}</h3>
                                                                                                                                                                                <p>Código: ${produto.codigo}</p>
                                                                                                                                                                                                <p>Quantidade: ${produto.quantidade}</p>
                                                                                                                                                                                                                <p>Valor: R$ ${produto.valor.toFixed(2)}</p>

                                                                                                                                                                                                                                <button onclick="alterarValor(${index})">
                                                                                                                                                                                                                                                    Alterar Valor
                                                                                                                                                                                                                                                                    </button>

                                                                                                                                                                                                                                                                                    <button onclick="alterarQuantidade(${index})">
                                                                                                                                                                                                                                                                                                        Alterar Quantidade
                                                                                                                                                                                                                                                                                                                        </button>
                                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                            `;
                                                                                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                function alterarValor(index) {
                                                                                                                                                                                                                                                                                                                                                    let novoValor = prompt("Digite o novo valor:");

                                                                                                                                                                                                                                                                                                                                                        if (novoValor !== null && novoValor.trim() !== "" && Number(novoValor) >= 0) {
                                                                                                                                                                                                                                                                                                                                                                produtos[index].valor = Number(novoValor);
                                                                                                                                                                                                                                                                                                                                                                        listarProdutos();
                                                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                            function alterarQuantidade(index) {
                                                                                                                                                                                                                                                                                                                                                                                let novaQuantidade = prompt("Digite a nova quantidade:");

                                                                                                                                                                                                                                                                                                                                                                                    if (novaQuantidade !== null && novaQuantidade.trim() !== "" && Number.isInteger(Number(novaQuantidade)) && Number(novaQuantidade) >= 0) {
                                                                                                                                                                                                                                                                                                                                                                                            produtos[index].quantidade = Number(novaQuantidade);
                                                                                                                                                                                                                                                                                                                                                                                                    listarProdutos();
                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                        