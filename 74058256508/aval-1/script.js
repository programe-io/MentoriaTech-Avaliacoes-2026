let produtos = [];

function cadastrarProduto(){

    const codigo = document.getElementById("codigo").value;
        const descricao = document.getElementById("descricao").value;
            const quantidade = Number(document.getElementById("quantidade").value);
                const valor = Number(document.getElementById("valor").value);

                    if(codigo=="" || descricao==""){
                            alert("Preencha todos os campos!");
                                    return;
                                        }

                                            produtos.push({
                                                    codigo,
                                                            descricao,
                                                                    quantidade,
                                                                            valor
                                                                                });

                                                                                    limparCampos();
                                                                                        listarProdutos();
                                                                                        }

                                                                                        function listarProdutos(){

                                                                                            let lista = document.getElementById("listaProdutos");
                                                                                                lista.innerHTML = "";

                                                                                                    produtos.forEach((produto,index)=>{

                                                                                                            lista.innerHTML += `
                                                                                                                    <tr>
                                                                                                                                <td>${produto.codigo}</td>
                                                                                                                                            <td>${produto.descricao}</td>
                                                                                                                                                        <td>${produto.quantidade}</td>
                                                                                                                                                                    <td>R$ ${produto.valor.toFixed(2)}</td>
                                                                                                                                                                                <td>
                                                                                                                                                                                                <button onclick="alterarValor(${index})">Valor</button>
                                                                                                                                                                                                                <button onclick="alterarQuantidade(${index})">Quantidade</button>
                                                                                                                                                                                                                            </td>
                                                                                                                                                                                                                                    </tr>
                                                                                                                                                                                                                                            `;
                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                function alterarValor(indice){

                                                                                                                                                                                                                                                    let novoValor = prompt("Novo valor:");

                                                                                                                                                                                                                                                        if(novoValor != null){
                                                                                                                                                                                                                                                                produtos[indice].valor = Number(novoValor);
                                                                                                                                                                                                                                                                        listarProdutos();
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            function alterarQuantidade(indice){

                                                                                                                                                                                                                                                                                let novaQuantidade = prompt("Nova quantidade:");

                                                                                                                                                                                                                                                                                    if(novaQuantidade != null){
                                                                                                                                                                                                                                                                                            produtos[indice].quantidade = Number(novaQuantidade);
                                                                                                                                                                                                                                                                                                    listarProdutos();
                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                        function limparCampos(){

                                                                                                                                                                                                                                                                                                            document.getElementById("codigo").value="";
                                                                                                                                                                                                                                                                                                                document.getElementById("descricao").value="";
                                                                                                                                                                                                                                                                                                                    document.getElementById("quantidade").value="";
                                                                                                                                                                                                                                                                                                                        document.getElementById("valor").value="";
                                                                                                                                                                                                                                                                                                                        }