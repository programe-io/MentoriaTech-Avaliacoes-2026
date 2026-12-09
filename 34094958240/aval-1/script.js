// Lista (array) para armazenar os objetos de produtos
let estoque = [
  { codigo: "001", descricao: "Teclado Mecânico", quantidade: 15, valor: 250.00 },
    { codigo: "002", descricao: "Mouse Gamer", quantidade: 30, valor: 120.50 }
    ];

    // 1. Função para cadastrar um novo produto
    function cadastrarProduto() {
      const codigo = document.getElementById("codigo").value.trim();
        const descricao = document.getElementById("descricao").value.trim();
          const quantidade = parseInt(document.getElementById("quantidade").value);
            const valor = parseFloat(document.getElementById("valor").value);

              if (!codigo || !descricao || isNaN(quantidade) || isNaN(valor)) {
                  mostrarMensagem("Preencha todos os campos corretamente para cadastrar.");
                      return;
                        }

                          const existe = estoque.find(produto => produto.codigo === codigo);
                            if (existe) {
                                mostrarMensagem("Já existe um produto cadastrado com este código.");
                                    return;
                                      }

                                        const novoProduto = {
                                            codigo: codigo,
                                                descricao: descricao,
                                                    quantidade: quantidade,
                                                        valor: valor
                                                          };

                                                            estoque.push(novoProduto);

                                                              document.getElementById("codigo").value = "";
                                                                document.getElementById("descricao").value = "";
                                                                  document.getElementById("quantidade").value = "";
                                                                    document.getElementById("valor").value = "";

                                                                      mostrarMensagem("Produto cadastrado com sucesso!");
                                                                        listarProdutos();
                                                                        }

                                                                        // 2. Função para listar os produtos cadastrados
                                                                        function listarProdutos() {
                                                                          const tabela = document.getElementById("tabelaProdutos");
                                                                            tabela.innerHTML = "";

                                                                              if (estoque.length === 0) {
                                                                                  tabela.innerHTML = "<tr><td colspan='4'>Nenhum produto cadastrado.</td></tr>";
                                                                                      return;
                                                                                        }

                                                                                          for (let i = 0; i < estoque.length; i++) {
                                                                                              const item = estoque[i];
                                                                                                  const linha = `
                                                                                                        <tr>
                                                                                                                <td>${item.codigo}</td>
                                                                                                                        <td>${item.descricao}</td>
                                                                                                                                <td>${item.quantidade}</td>
                                                                                                                                        <td>R$ ${item.valor.toFixed(2).replace(".", ",")}</td>
                                                                                                                                              </tr>
                                                                                                                                                  `;
                                                                                                                                                      tabela.innerHTML += linha;
                                                                                                                                                        }
                                                                                                                                                        }

                                                                                                                                                        // 3. Função para alterar o valor de um produto
                                                                                                                                                        function alterarValor() {
                                                                                                                                                          const codigo = document.getElementById("codigoAlterar").value.trim();
                                                                                                                                                            const novoValor = parseFloat(document.getElementById("novoValor").value);

                                                                                                                                                              if (!codigo || isNaN(novoValor) || novoValor < 0) {
                                                                                                                                                                  mostrarMensagem("Informe o código e um valor válido.");
                                                                                                                                                                      return;
                                                                                                                                                                        }

                                                                                                                                                                          const produto = estoque.find(p => p.codigo === codigo);
                                                                                                                                                                            if (!produto) {
                                                                                                                                                                                mostrarMensagem("Produto não encontrado com esse código.");
                                                                                                                                                                                    return;
                                                                                                                                                                                      }

                                                                                                                                                                                        produto.valor = novoValor;
                                                                                                                                                                                          document.getElementById("codigoAlterar").value = "";
                                                                                                                                                                                            document.getElementById("novoValor").value = "";

                                                                                                                                                                                              mostrarMensagem(`Valor do produto ${produto.descricao} atualizado!`);
                                                                                                                                                                                                listarProdutos();
                                                                                                                                                                                                }

                                                                                                                                                                                                // 4. Função para alterar a quantidade de um produto
                                                                                                                                                                                                function alterarQuantidade() {
                                                                                                                                                                                                  const codigo = document.getElementById("codigoQtd").value.trim();
                                                                                                                                                                                                    const novaQuantidade = parseInt(document.getElementById("novaQuantidade").value);

                                                                                                                                                                                                      if (!codigo || isNaN(novaQuantidade) || novaQuantidade < 0) {
                                                                                                                                                                                                          mostrarMensagem("Informe o código e uma quantidade válida.");
                                                                                                                                                                                                              return;
                                                                                                                                                                                                                }

                                                                                                                                                                                                                  const produto = estoque.find(p => p.codigo === codigo);
                                                                                                                                                                                                                    if (!produto) {
                                                                                                                                                                                                                        mostrarMensagem("Produto não encontrado com esse código.");
                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                produto.quantidade = novaQuantidade;
                                                                                                                                                                                                                                  document.getElementById("codigoQtd").value = "";
                                                                                                                                                                                                                                    document.getElementById("novaQuantidade").value = "";

                                                                                                                                                                                                                                      mostrarMensagem(`Quantidade do produto ${produto.descricao} atualizada!`);
                                                                                                                                                                                                                                        listarProdutos();
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        function mostrarMensagem(texto) {
                                                                                                                                                                                                                                          document.getElementById("mensagem").textContent = texto;
                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                          // Exibe os produtos iniciais ao carregar a página
                                                                                                                                                                                                                                          listarProdutos();
                                                                                                                                                                                                                                          