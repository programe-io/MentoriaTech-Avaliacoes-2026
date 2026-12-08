let produtos = [];

function cadastrar() {
  let codigo = prompt("Digite o código do produto:");
    let descricao = prompt("Digite a descrição do produto:");
      let quantidade = Number(prompt("Digite a quantidade:"));
        let valor = Number(prompt("Digite o valor:"));

          produtos.push({ codigo, descricao, quantidade, valor });
            alert("Produto cadastrado com sucesso!");
            }

            function listar() {
              if (produtos.length === 0) {
                  alert("Nenhum produto cadastrado.");
                      return;
                        }

                          let lista = "PRODUTOS CADASTRADOS:\n\n";
                            for (let p of produtos) {
                                lista += `Código: ${p.codigo} | ${p.descricao} | Qtd: ${p.quantidade} | Valor: R$ ${p.valor.toFixed(2)}\n`;
                                  }
                                    alert(lista);
                                    }

                                    function alterarValor() {
                                      let codigo = prompt("Digite o código do produto para alterar o valor:");
                                        let produto = produtos.find(p => p.codigo === codigo);

                                          if (!produto) {
                                              alert("Produto não encontrado!");
                                                  return;
                                                    }

                                                      let novoValor = Number(prompt(`Valor atual: R$ ${produto.valor}\nDigite o novo valor:`));
                                                        produto.valor = novoValor;
                                                          alert("Valor alterado com sucesso!");
                                                          }

                                                          function alterarQuantidade() {
                                                            let codigo = prompt("Digite o código do produto para alterar a quantidade:");
                                                              let produto = produtos.find(p => p.codigo === codigo);

                                                                if (!produto) {
                                                                    alert("Produto não encontrado!");
                                                                        return;
                                                                          }

                                                                            let novaQtd = Number(prompt(`Quantidade atual: ${produto.quantidade}\nDigite a nova quantidade:`));
                                                                              produto.quantidade = novaQtd;
                                                                                alert("Quantidade alterada com sucesso!");
                                                                                }

                                                                                // Menu principal
                                                                                let opcao;
                                                                                do {
                                                                                  opcao = prompt(
                                                                                      "SISTEMA DE ESTOQUE\n\n" +
                                                                                          "1 - Cadastrar novo produto\n" +
                                                                                              "2 - Listar os produtos cadastrados\n" +
                                                                                                  "3 - Alterar o valor de um produto\n" +
                                                                                                      "4 - Alterar a quantidade de um produto\n" +
                                                                                                          "5 - Sair\n\n" +
                                                                                                              "Escolha uma opção:"
                                                                                                                );

                                                                                                                  if (opcao === "1") cadastrar();
                                                                                                                    else if (opcao === "2") listar();
                                                                                                                      else if (opcao === "3") alterarValor();
                                                                                                                        else if (opcao === "4") alterarQuantidade();
                                                                                                                          else if (opcao === "5") alert("Saindo do sistema...");
                                                                                                                            else if (opcao !== null) alert("Opção inválida!");

                                                                                                                            } while (opcao !== "5" && opcao !== null);