
let quantidade = 0;
let total = 0;
let produtos = [];

function adicionar(nome, preco) {

    quantidade++;
        total += preco;

            produtos.push({
                    nome: nome,
                            preco: preco
                                });

                                    document.getElementById("quantidade")
                                            .innerText = quantidade;

                                                atualizarCarrinho();

                                                    alert(nome + " adicionado ao carrinho!");
                                                    }

                                                    function atualizarCarrinho() {

                                                        let lista = document.getElementById("lista");

                                                            lista.innerHTML = "";

                                                                produtos.forEach(function(produto) {

                                                                        lista.innerHTML += `
                                                                                    <p>${produto.nome} - R$ ${produto.preco.toFixed(2)}</p>
                                                                                            `;

                                                                                                });

                                                                                                    document.getElementById("total").innerText =
                                                                                                            total.toFixed(2).replace(".", ",");
                                                                                                            }

                                                                                                            function finalizar() {

                                                                                                                if (quantidade === 0) {

                                                                                                                        alert("Seu carrinho está vazio!");

                                                                                                                            } else {

                                                                                                                                    alert("Compra realizada com sucesso! " +
                                                                                                                                            "Total: R$ " + total.toFixed(2));

                                                                                                                                                }
                                                                                                                                                }

                                                                                                                                                function enviar() {

                                                                                                                                                    let nome = document.getElementById("nome").value;

                                                                                                                                                        if (nome === "") {

                                                                                                                                                                alert("Digite seu nome!");

                                                                                                                                                                    } else {

                                                                                                                                                                            alert("Olá, " + nome +
                                                                                                                                                                                    "! Obrigado por visitar nosso supermercado.");

                                                                                                                                                                                        }
                                                                                                                                                                                        }
                                                                                                                                                                                        