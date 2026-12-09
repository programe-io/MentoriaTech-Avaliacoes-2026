
// Mensagem de boas-vindas
alert("Bem-vinda à Encanto Acessórios! 💜");

// Criar contador do carrinho
let carrinho = 0;

// Função para adicionar produtos
function adicionarCarrinho(produto) {
    carrinho++;

        alert(produto + " foi adicionado ao carrinho!");

            document.getElementById("contador").innerText = carrinho;
            }

            // Função para finalizar compra
            function finalizarCompra() {
                if (carrinho > 0) {
                        alert("Compra realizada com sucesso! Obrigada pela preferência! 💜");
                                carrinho = 0;
                                        document.getElementById("contador").innerText = carrinho;
                                            } else {
                                                    alert("Seu carrinho está vazio!");
                                                        }
                                                        }
                                                        <script src="script.js"></script>