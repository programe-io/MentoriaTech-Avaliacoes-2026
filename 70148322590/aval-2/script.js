// Produtos já cadastrados no código
const produtos = [
  { codigo: 1, descricao: "Teclado Mecânico", quantidade: 15, valor: 249.9 },
    { codigo: 2, descricao: "Mouse sem Fio", quantidade: 30, valor: 79.9 },
      { codigo: 3, descricao: "Monitor 24 polegadas", quantidade: 8, valor: 799.0 },
        { codigo: 4, descricao: "Headset Gamer", quantidade: 12, valor: 199.5 },
          { codigo: 5, descricao: "Webcam Full HD", quantidade: 20, valor: 149.9 },
          ];

          const listaProdutos = document.getElementById("listaProdutos");
          const mensagem = document.getElementById("mensagem");

          function formatarMoeda(valor) {
            return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
            }

            function mostrarMensagem(texto, tipo) {
              mensagem.textContent = texto;
                mensagem.className = "mensagem " + tipo;
                }

                // Listar os produtos cadastrados
                function listarProdutos() {
                  listaProdutos.innerHTML = "";

                    for (const p of produtos) {
                        const linha = document.createElement("tr");
                            linha.innerHTML = `
                                  <td>${p.codigo}</td>
                                        <td>${p.descricao}</td>
                                              <td>${p.quantidade}</td>
                                                    <td>${formatarMoeda(p.valor)}</td>
                                                        `;
                                                            listaProdutos.appendChild(linha);
                                                              }
                                                              }

                                                              function buscarProduto(codigo) {
                                                                return produtos.find((p) => p.codigo === codigo);
                                                                }

                                                                // Cadastrar um novo produto
                                                                function cadastrarProduto() {
                                                                  const codigo = parseInt(document.getElementById("codigo").value);
                                                                    const descricao = document.getElementById("descricao").value.trim();
                                                                      const quantidade = parseInt(document.getElementById("quantidade").value);
                                                                        const valor = parseFloat(document.getElementById("valor").value);

                                                                          if (isNaN(codigo) || descricao === "" || isNaN(quantidade) || isNaN(valor)) {
                                                                              mostrarMensagem("Preencha todos os campos corretamente.", "erro");
                                                                                  return;
                                                                                    }

                                                                                      if (buscarProduto(codigo)) {
                                                                                          mostrarMensagem("Já existe um produto com esse código.", "erro");
                                                                                              return;
                                                                                                }

                                                                                                  produtos.push({ codigo, descricao, quantidade, valor });
                                                                                                    listarProdutos();
                                                                                                      mostrarMensagem("Produto cadastrado com sucesso!", "sucesso");

                                                                                                        document.getElementById("codigo").value = "";
                                                                                                          document.getElementById("descricao").value = "";
                                                                                                            document.getElementById("quantidade").value = "";
                                                                                                              document.getElementById("valor").value = "";
                                                                                                              }

                                                                                                              // Alterar o valor de um produto
                                                                                                              function alterarValor() {
                                                                                                                const codigo = parseInt(document.getElementById("altCodigo").value);
                                                                                                                  const novoValor = parseFloat(document.getElementById("novoValor").value);

                                                                                                                    const produto = buscarProduto(codigo);

                                                                                                                      if (!produto) {
                                                                                                                          mostrarMensagem("Produto não encontrado.", "erro");
                                                                                                                              return;
                                                                                                                                }

                                                                                                                                  if (isNaN(novoValor) || novoValor < 0) {
                                                                                                                                      mostrarMensagem("Informe um valor válido.", "erro");
                                                                                                                                          return;
                                                                                                                                            }

                                                                                                                                              produto.valor = novoValor;
                                                                                                                                                listarProdutos();
                                                                                                                                                  mostrarMensagem("Valor alterado com sucesso!", "sucesso");
                                                                                                                                                  }

                                                                                                                                                  // Alterar a quantidade de um produto
                                                                                                                                                  function alterarQuantidade() {
                                                                                                                                                    const codigo = parseInt(document.getElementById("altCodigo").value);
                                                                                                                                                      const novaQuantidade = parseInt(document.getElementById("novaQuantidade").value);

                                                                                                                                                        const produto = buscarProduto(codigo);

                                                                                                                                                          if (!produto) {
                                                                                                                                                              mostrarMensagem("Produto não encontrado.", "erro");
                                                                                                                                                                  return;
                                                                                                                                                                    }

                                                                                                                                                                      if (isNaN(novaQuantidade) || novaQuantidade < 0) {
                                                                                                                                                                          mostrarMensagem("Informe uma quantidade válida.", "erro");
                                                                                                                                                                              return;
                                                                                                                                                                                }

                                                                                                                                                                                  produto.quantidade = novaQuantidade;
                                                                                                                                                                                    listarProdutos();
                                                                                                                                                                                      mostrarMensagem("Quantidade alterada com sucesso!", "sucesso");
                                                                                                                                                                                      }

                                                                                                                                                                                      document.getElementById("btnCadastrar").addEventListener("click", cadastrarProduto);
                                                                                                                                                                                      document.getElementById("btnAlterarValor").addEventListener("click", alterarValor);
                                                                                                                                                                                      document.getElementById("btnAlterarQuantidade").addEventListener("click", alterarQuantidade);

                                                                                                                                                                                      // Mostra os produtos ao abrir a página
                                                                                                                                                                                      listarProdutos();