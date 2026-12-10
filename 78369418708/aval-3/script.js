// FUNÇÃO DE COMPRA
function comprar(produto, preco) {
    let telefone = "5500000000000";

        let mensagem = 
                "Olá! Gostaria de comprar: " +
                        produto +
                                " - R$ " +
                                        preco;

                                            let link = "https://wa.me/" + telefone +
                                                    "?text=" + encodeURIComponent(mensagem);

                                                        window.open(link, "_blank");
                                                        }

                                                        // MENSAGEM DE BOAS-VINDAS
                                                        window.onload = function() {
                                                            console.log("Bem-vinda à Charm Acessórios!");
                                                            };

                                                            // CONTADOR DE CLIQUES
                                                            let totalCompras = 0;

                                                            function adicionarCarrinho() {
                                                                totalCompras++;

                                                                    alert("Produto adicionado! Total de itens: " + totalCompras);
                                                                    }