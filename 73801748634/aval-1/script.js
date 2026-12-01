const estoque = [];

// Referências do DOM
const formCadastro = document.getElementById('form-cadastro');
const formValor = document.getElementById('form-valor');
const formQuantidade = document.getElementById('form-quantidade');
const tabelaProdutos = document.getElementById('tabela-produtos');

// 1. Cadastrar novo produto
formCadastro.addEventListener('submit', (e) => {
  e.preventDefault();

    const codigo = document.getElementById('codigo').value.trim();
      const descricao = document.getElementById('descricao').value.trim();
        const quantidade = parseInt(document.getElementById('quantidade').value, 10);
          const valor = parseFloat(document.getElementById('valor').value);

            if (estoque.some((p) => p.codigo.toLowerCase() === codigo.toLowerCase())) {
                alert('Erro: Já existe um produto cadastrado com este código.');
                    return;
                      }

                        estoque.push({ codigo, descricao, quantidade, valor });
                          formCadastro.reset();
                            listarProdutos();
                            });

                            // 2. Listar os produtos cadastrados
                            function listarProdutos() {
                              tabelaProdutos.innerHTML = '';

                                if (estoque.length === 0) {
                                    tabelaProdutos.innerHTML = `
                                          <tr>
                                                  <td colspan="4" style="text-align: center; color: #64748b;">
                                                            Nenhum produto cadastrado.
                                                                    </td>
                                                                          </tr>
                                                                              `;
                                                                                  return;
                                                                                    }

                                                                                      estoque.forEach((produto) => {
                                                                                          const tr = document.createElement('tr');
                                                                                              tr.innerHTML = `
                                                                                                    <td>${produto.codigo}</td>
                                                                                                          <td>${produto.descricao}</td>
                                                                                                                <td>${produto.quantidade}</td>
                                                                                                                      <td>R$ ${produto.valor.toFixed(2).replace('.', ',')}</td>
                                                                                                                          `;
                                                                                                                              tabelaProdutos.appendChild(tr);
                                                                                                                                });
                                                                                                                                }

                                                                                                                                // 3. Alterar o valor de um produto
                                                                                                                                formValor.addEventListener('submit', (e) => {
                                                                                                                                  e.preventDefault();

                                                                                                                                    const codigo = document.getElementById('codigo-valor').value.trim();
                                                                                                                                      const novoValor = parseFloat(document.getElementById('novo-valor').value);

                                                                                                                                        const produto = estoque.find((p) => p.codigo.toLowerCase() === codigo.toLowerCase());

                                                                                                                                          if (!produto) {
                                                                                                                                              alert('Produto não encontrado.');
                                                                                                                                                  return;
                                                                                                                                                    }

                                                                                                                                                      produto.valor = novoValor;
                                                                                                                                                        formValor.reset();
                                                                                                                                                          listarProdutos();
                                                                                                                                                          });

                                                                                                                                                          // 4. Alterar a quantidade de um produto
                                                                                                                                                          formQuantidade.addEventListener('submit', (e) => {
                                                                                                                                                            e.preventDefault();

                                                                                                                                                              const codigo = document.getElementById('codigo-qtd').value.trim();
                                                                                                                                                                const novaQtd = parseInt(document.getElementById('nova-qtd').value, 10);

                                                                                                                                                                  const produto = estoque.find((p) => p.codigo.toLowerCase() === codigo.toLowerCase());

                                                                                                                                                                    if (!produto) {
                                                                                                                                                                        alert('Produto não encontrado.');
                                                                                                                                                                            return;
                                                                                                                                                                              }

                                                                                                                                                                                produto.quantidade = novaQtd;
                                                                                                                                                                                  formQuantidade.reset();
                                                                                                                                                                                    listarProdutos();
                                                                                                                                                                                    });

                                                                                                                                                                                    // Inicializa a tabela vazia ao carregar a página
                                                                                                                                                                                    listarProdutos();
                                                                                                                                                                                    