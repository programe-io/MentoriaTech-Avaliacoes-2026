
let produtos = [];

function cadastrar() {
    let codigo = document.getElementById("codigo").value;
        let descricao = document.getElementById("descricao").value;
            let quantidade = Number(document.getElementById("quantidade").value);
                let valor = Number(document.getElementById("valor").value);

                    if (!codigo || !descricao || quantidade < 0 || !document.getElementById("quantidade").value || !document.getElementById("valor").value || valor < 0) {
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

                                                                                                            listar();

                                                                                                                alert("Produto cadastrado com sucesso!");
                                                                                                                }

                                                                                                                function listar() {
                                                                                                                    let lista = document.getElementById("lista");

                                                                                                                        lista.innerHTML = "";

                                                                                                                            produtos.forEach(produto => {
                                                                                                                                    lista.innerHTML += `
                                                                                                                                                <tr>
                                                                                                                                                                <td>${produto.codigo}</td>
                                                                                                                                                                                <td>${produto.descricao}</td>
                                                                                                                                                                                                <td>${produto.quantidade}</td>
                                                                                                                                                                                                                <td>R$ ${produto.valor.toFixed(2)}</td>
                                                                                                                                                                                                                            </tr>
                                                                                                                                                                                                                                    `;
                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        function alterarValor() {
                                                                                                                                                                                                                                            let codigo = document.getElementById("codigoAlterar").value;
                                                                                                                                                                                                                                                let valor = Number(document.getElementById("novoValor").value);

                                                                                                                                                                                                                                                    let produto = produtos.find(p => p.codigo === codigo);

                                                                                                                                                                                                                                                        if (!produto || document.getElementById("novoValor").value === "" || valor < 0) {
                                                                                                                                                                                                                                                                alert("Produto ou valor inválido!");
                                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                produto.valor = valor;

                                                                                                                                                                                                                                                                                    listar();

                                                                                                                                                                                                                                                                                        alert("Valor alterado com sucesso!");
                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                        function alterarQuantidade() {
                                                                                                                                                                                                                                                                                            let codigo = document.getElementById("codigoAlterar").value;
                                                                                                                                                                                                                                                                                                let quantidade = Number(document.getElementById("novaQuantidade").value);

                                                                                                                                                                                                                                                                                                    let produto = produtos.find(p => p.codigo === codigo);

                                                                                                                                                                                                                                                                                                        if (!produto || document.getElementById("novaQuantidade").value === "" || quantidade < 0) {
                                                                                                                                                                                                                                                                                                                alert("Produto ou quantidade inválida!");
                                                                                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                produto.quantidade = quantidade;

                                                                                                                                                                                                                                                                                                                                    listar();

                                                                                                                                                                                                                                                                                                                                        alert("Quantidade alterada com sucesso!");
                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                        