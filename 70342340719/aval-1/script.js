const estoque = [];

function cadastrarProduto(codigo, descricao, quantidade, valor) {
  estoque.push({ codigo, descricao, quantidade, valor });
  }

  function listarProdutos() {
    estoque.forEach(p =>
        console.log(`Código: ${p.codigo} | ${p.descricao} | Qtd: ${p.quantidade} | R$ ${p.valor.toFixed(2)}`)
          );
          }

          function alterarValor(codigo, novoValor) {
            const produto = estoque.find(p => p.codigo === codigo);
              if (produto) produto.valor = novoValor;
                else console.log("Produto não encontrado.");
                }

                function alterarQuantidade(codigo, novaQtd) {
                  const produto = estoque.find(p => p.codigo === codigo);
                    if (produto) produto.quantidade = novaQtd;
                      else console.log("Produto não encontrado.");
                      }

                      // Uso:
                      cadastrarProduto(1, "Teclado", 10, 89.90);
                      alterarValor(1, 79.90);
                      alterarQuantidade(1, 15);
                      listarProdutos();   