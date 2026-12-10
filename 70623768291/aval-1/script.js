let produtos = [];
let editandoIndice = -1;

function cadastrarProduto() {
  const codigo = document.getElementById('codigo').value.trim();
    const descricao = document.getElementById('descricao').value.trim();
      const quantidade = parseInt(document.getElementById('quantidade').value);
        const valor = parseFloat(document.getElementById('valor').value);

          if (!codigo || !descricao || isNaN(quantidade) || isNaN(valor)) {
              alert('Preencha todos os campos corretamente!');
                  return;
                    }

                      const jaExiste = produtos.findIndex(p => p.codigo === codigo);
                        if (jaExiste !== -1 && jaExiste !== editandoIndice) {
                            alert('Já existe um produto com esse código!');
                                return;
                                  }

                                    const produto = { codigo, descricao, quantidade, valor };

                                      if (editandoIndice === -1) {
                                          produtos.push(produto);
                                            } else {
                                                produtos[editandoIndice] = produto;
                                                    editandoIndice = -1;
                                                        document.querySelector('.btn-cadastrar').textContent = 'Cadastrar Produto';
                                                          }

                                                            limparCampos();
                                                              listarProdutos();
                                                              }

                                                              function listarProdutos() {
                                                                const tbody = document.getElementById('listaProdutos');
                                                                  tbody.innerHTML = '';

                                                                    if (produtos.length === 0) {
                                                                        tbody.innerHTML = '<tr><td colspan="6" class="vazio">Nenhum produto cadastrado ainda.</td></tr>';
                                                                            document.getElementById('valorTotalEstoque').textContent = '';
                                                                                return;
                                                                                  }

                                                                                    let totalGeral = 0;

                                                                                      produtos.forEach((p, i) => {
                                                                                          const total = p.quantidade * p.valor;
                                                                                              totalGeral += total;

                                                                                                  tbody.innerHTML += `
                                                                                                        <tr>
                                                                                                                <td>${p.codigo}</td>
                                                                                                                        <td>${p.descricao}</td>
                                                                                                                                <td>${p.quantidade}</td>
                                                                                                                                        <td>R$ ${p.valor.toFixed(2).replace('.', ',')}</td>
                                                                                                                                                <td>R$ ${total.toFixed(2).replace('.', ',')}</td>
                                                                                                                                                        <td>
                                                                                                                                                                  <button class="btn-editar" onclick="editarProduto(${i})">Editar</button>
                                                                                                                                                                            <button class="btn-excluir" onclick="excluirProduto(${i})">Excluir</button>
                                                                                                                                                                                    </td>
                                                                                                                                                                                          </tr>
                                                                                                                                                                                              `;
                                                                                                                                                                                                });

                                                                                                                                                                                                  document.getElementById('valorTotalEstoque').textContent =
                                                                                                                                                                                                      'Valor total do estoque: R$ ' + totalGeral.toFixed(2).replace('.', ',');
                                                                                                                                                                                                      }

                                                                                                                                                                                                      function editarProduto(i) {
                                                                                                                                                                                                        const p = produtos[i];
                                                                                                                                                                                                          document.getElementById('codigo').value = p.codigo;
                                                                                                                                                                                                            document.getElementById('descricao').value = p.descricao;
                                                                                                                                                                                                              document.getElementById('quantidade').value = p.quantidade;
                                                                                                                                                                                                                document.getElementById('valor').value = p.valor;
                                                                                                                                                                                                                  editandoIndice = i;
                                                                                                                                                                                                                    document.querySelector('.btn-cadastrar').textContent = 'Salvar Alteração';
                                                                                                                                                                                                                      window.scrollTo({ top: 0, behavior: 'smooth' });
                                                                                                                                                                                                                      }

                                                                                                                                                                                                                      function excluirProduto(i) {
                                                                                                                                                                                                                        if (confirm('Deseja excluir este produto?')) {
                                                                                                                                                                                                                            produtos.splice(i, 1);
                                                                                                                                                                                                                                listarProdutos();
                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                  function limparCampos() {
                                                                                                                                                                                                                                    document.getElementById('codigo').value = '';
                                                                                                                                                                                                                                      document.getElementById('descricao').value = '';
                                                                                                                                                                                                                                        document.getElementById('quantidade').value = '';
                                                                                                                                                                                                                                          document.getElementById('valor').value = '';
                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                          // Exemplos para testar
                                                                                                                                                                                                                                          produtos = [
                                                                                                                                                                                                                                            { codigo: '001', descricao: 'Arroz 5kg', quantidade: 20, valor: 28.90 },
                                                                                                                                                                                                                                              { codigo: '002', descricao: 'Feijão 1kg', quantidade: 35, valor: 8.50 }
                                                                                                                                                                                                                                              ];
                                                                                                                                                                                                                                              listarProdutos();