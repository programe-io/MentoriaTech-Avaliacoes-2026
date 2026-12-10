const formProduto = document.getElementById("form-produto");
const inputDescricao = document.getElementById("descricao");
const inputQuantidade = document.getElementById("quantidade");
const inputValor = document.getElementById("valor");
const tabelaProdutos = document.getElementById("tabela-produtos");
const mensagemVazia = document.getElementById("mensagem-vazia");

const produtos = [];
let proximoCodigo = 1;

function listarProdutos() {
  tabelaProdutos.innerHTML = "";

    if (produtos.length === 0) {
        mensagemVazia.style.display = "block";
            return;
              }

                mensagemVazia.style.display = "none";

                  produtos.forEach((prod) => {
                      const tr = document.createElement("tr");
                          tr.innerHTML = `
                                <td>${prod.codigo}</td>
                                      <td>${prod.descricao}</td>
                                            <td>${prod.quantidade}</td>
                                                  <td>R$ ${prod.valor.toFixed(2)}</td>
                                                        <td>
                                                                <button class="btn-acao" onclick="adicionarUnidade(${prod.codigo})">+1 Qtd</button>
                                                                        <button class="btn-acao" onclick="alterarPreco(${prod.codigo})">Valor</button>
                                                                                <button class="btn-acao btn-excluir" onclick="removerProduto(${prod.codigo})">Remover</button>
                                                                                      </td>
                                                                                          `;
                                                                                              tabelaProdutos.appendChild(tr);
                                                                                                });

                                                                                                  console.log(produtos);
                                                                                                  }

                                                                                                  function cadastrarProduto(descricao, quantidade, valor) {
                                                                                                    if (!descricao || quantidade < 0 || valor < 0) {
                                                                                                        throw new Error("Dados inválidos para o cadastro do produto");
                                                                                                          }

                                                                                                            const novoProduto = {
                                                                                                                codigo: proximoCodigo++,
                                                                                                                    descricao,
                                                                                                                        quantidade,
                                                                                                                            valor
                                                                                                                              };

                                                                                                                                produtos.push(novoProduto);
                                                                                                                                  listarProdutos();
                                                                                                                                  }

                                                                                                                                  function atualizarValor(codigoProduto, novoValor) {
                                                                                                                                    if (novoValor <= 0) {
                                                                                                                                        throw new Error("Valor deve ser maior que zero");
                                                                                                                                          }

                                                                                                                                            const produto = produtos.find((prod) => prod.codigo === codigoProduto);
                                                                                                                                              if (produto) {
                                                                                                                                                  produto.valor = novoValor;
                                                                                                                                                      listarProdutos();
                                                                                                                                                        } else {
                                                                                                                                                            throw new Error("Produto não encontrado");
                                                                                                                                                              }
                                                                                                                                                              }

                                                                                                                                                              function atualizarQuantidade(codigoProduto, novaQuantidade) {
                                                                                                                                                                if (novaQuantidade < 1) {
                                                                                                                                                                    throw new Error("Quantidade deve ser maior que zero");
                                                                                                                                                                      }

                                                                                                                                                                        const produto = produtos.find((prod) => prod.codigo === codigoProduto);
                                                                                                                                                                          if (produto) {
                                                                                                                                                                              produto.quantidade += novaQuantidade;
                                                                                                                                                                                  listarProdutos();
                                                                                                                                                                                    } else {
                                                                                                                                                                                        throw new Error("Produto não encontrado");
                                                                                                                                                                                          }
                                                                                                                                                                                          }

                                                                                                                                                                                          window.adicionarUnidade = function (codigoProduto) {
                                                                                                                                                                                            atualizarQuantidade(codigoProduto, 1);
                                                                                                                                                                                            };

                                                                                                                                                                                            window.alterarPreco = function (codigoProduto) {
                                                                                                                                                                                              const produto = produtos.find((prod) => prod.codigo === codigoProduto);
                                                                                                                                                                                                if (!produto) return;

                                                                                                                                                                                                  const entrada = prompt(`Novo valor para "${produto.descricao}":`, produto.valor);
                                                                                                                                                                                                    if (entrada === null) return;

                                                                                                                                                                                                      const novoValor = parseFloat(entrada.replace(",", "."));
                                                                                                                                                                                                        if (Number.isNaN(novoValor) || novoValor <= 0) {
                                                                                                                                                                                                            alert("Valor deve ser maior que zero.");
                                                                                                                                                                                                                return;
                                                                                                                                                                                                                  }

                                                                                                                                                                                                                    atualizarValor(codigoProduto, novoValor);
                                                                                                                                                                                                                    };

                                                                                                                                                                                                                    window.removerProduto = function (codigoProduto) {
                                                                                                                                                                                                                      const indice = produtos.findIndex((prod) => prod.codigo === codigoProduto);
                                                                                                                                                                                                                        if (indice !== -1) {
                                                                                                                                                                                                                            produtos.splice(indice, 1);
                                                                                                                                                                                                                                listarProdutos();
                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                  };

                                                                                                                                                                                                                                  formProduto.addEventListener("submit", (event) => {
                                                                                                                                                                                                                                    event.preventDefault();

                                                                                                                                                                                                                                      const descricao = inputDescricao.value.trim();
                                                                                                                                                                                                                                        const quantidade = parseInt(inputQuantidade.value, 10);
                                                                                                                                                                                                                                          const valor = parseFloat(inputValor.value);

                                                                                                                                                                                                                                            try {
                                                                                                                                                                                                                                                cadastrarProduto(descricao, quantidade, valor);
                                                                                                                                                                                                                                                    formProduto.reset();
                                                                                                                                                                                                                                                        inputDescricao.focus();
                                                                                                                                                                                                                                                          } catch (erro) {
                                                                                                                                                                                                                                                              alert(erro.message);
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                // Execução inicial igual ao exemplo da imagem
                                                                                                                                                                                                                                                                listarProdutos();
                                                                                                                                                                                                                                                                cadastrarProduto("Cadeira Gamer", 12, 699.00);
                                                                                                                                                                                                                                                                cadastrarProduto("Mouse Logi", 38, 99.00);
                                                                                                                                                                                                                                                                atualizarValor(2, 97.00);
                                                                                                                                                                                                                                                                atualizarQuantidade(1, 3);
                                                                                                                                                                                                                                                                