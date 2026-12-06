const estoque = [];

function buscarProduto(codigo) {
  return estoque.find((item) => item.codigo.toLowerCase() === codigo.trim().toLowerCase());
  }

  function cadastrarProduto() {
    const codigo = (prompt("Código do produto:") || "").trim();
      if (!codigo || buscarProduto(codigo)) {
          alert("Código inválido ou já cadastrado.");
              return;
                }
                  const descricao = (prompt("Descrição do produto:") || "").trim();
                    const quantidade = parseInt(prompt("Quantidade:") || "", 10);
                      const valor = parseFloat((prompt("Valor:") || "").replace(",", "."));

                        if (Number.isNaN(quantidade) || quantidade < 0 || Number.isNaN(valor) || valor < 0) {
                            alert("Quantidade ou valor inválido.");
                                return;
                                  }

                                    estoque.push({ codigo, descricao, quantidade, valor });
                                      alert("Produto cadastrado com sucesso!");
                                      }

                                      function listarProdutos() {
                                        console.clear();
                                          console.log("=== PRODUTOS CADASTRADOS ===");
                                            if (estoque.length === 0) {
                                                console.log("Nenhum produto cadastrado.");
                                                    alert("Nenhum produto cadastrado.");
                                                        return;
                                                          }
                                                            console.table(estoque);
                                                              alert(
                                                                  estoque
                                                                        .map((p) => `${p.codigo} | ${p.descricao} | Qtd: ${p.quantidade} | Valor: ${p.valor.toFixed(2)}`)
                                                                              .join("\n")
                                                                                );
                                                                                }

                                                                                function alterarValor() {
                                                                                  const codigo = (prompt("Código do produto:") || "").trim();
                                                                                    const produto = buscarProduto(codigo);
                                                                                      if (!produto) {
                                                                                          alert("Produto não encontrado.");
                                                                                              return;
                                                                                                }
                                                                                                  const novoValor = parseFloat((prompt(`Valor atual: ${produto.valor.toFixed(2)}\nNovo valor:`) || "").replace(",", "."));
                                                                                                    if (Number.isNaN(novoValor) || novoValor < 0) {
                                                                                                        alert("Valor inválido.");
                                                                                                            return;
                                                                                                              }
                                                                                                                produto.valor = novoValor;
                                                                                                                  alert("Valor alterado com sucesso!");
                                                                                                                  }

                                                                                                                  function alterarQuantidade() {
                                                                                                                    const codigo = (prompt("Código do produto:") || "").trim();
                                                                                                                      const produto = buscarProduto(codigo);
                                                                                                                        if (!produto) {
                                                                                                                            alert("Produto não encontrado.");
                                                                                                                                return;
                                                                                                                                  }
                                                                                                                                    const novaQtd = parseInt(prompt(`Quantidade atual: ${produto.quantidade}\nNova quantidade:`) || "", 10);
                                                                                                                                      if (Number.isNaN(novaQtd) || novaQtd < 0) {
                                                                                                                                          alert("Quantidade inválida.");
                                                                                                                                              return;
                                                                                                                                                }
                                                                                                                                                  produto.quantidade = novaQtd;
                                                                                                                                                    alert("Quantidade alterada com sucesso!");
                                                                                                                                                    }

                                                                                                                                                    while (true) {
                                                                                                                                                      const opcao = prompt(
                                                                                                                                                          "SISTEMA DE ESTOQUE\n" +
                                                                                                                                                                "1 - Cadastrar novo produto\n" +
                                                                                                                                                                      "2 - Listar produtos cadastrados\n" +
                                                                                                                                                                            "3 - Alterar valor de um produto\n" +
                                                                                                                                                                                  "4 - Alterar quantidade de um produto\n" +
                                                                                                                                                                                        "0 - Sair"
                                                                                                                                                                                          );

                                                                                                                                                                                            if (opcao === null || opcao.trim() === "0") break;
                                                                                                                                                                                              if (opcao.trim() === "1") cadastrarProduto();
                                                                                                                                                                                                else if (opcao.trim() === "2") listarProdutos();
                                                                                                                                                                                                  else if (opcao.trim() === "3") alterarValor();
                                                                                                                                                                                                    else if (opcao.trim() === "4") alterarQuantidade();
                                                                                                                                                                                                      else alert("Opção inválida.");
                                                                                                                                                                                                      }
                                                                                                                                                                                                      