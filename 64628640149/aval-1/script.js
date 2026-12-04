
let produtos = JSON.parse(localStorage.getItem("estoque")) || [];

const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const mensagem = document.getElementById("mensagem");
const resumo = document.getElementById("resumo");

function salvar() {
  localStorage.setItem("estoque", JSON.stringify(produtos));
  }

  function moeda(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
            currency: "BRL"
              });
              }

              function mostrarProdutos() {
                lista.innerHTML = "";

                  if (produtos.length === 0) {
                      lista.innerHTML =
                            '<tr><td class="vazio" colspan="5">Nenhum produto cadastrado.</td></tr>';
                              }

                                produtos.forEach((produto, indice) => {
                                    const linha = document.createElement("tr");

                                        linha.innerHTML = `
                                              <td>${produto.codigo}</td>
                                                    <td>${produto.descricao}</td>
                                                          <td>${produto.quantidade}</td>
                                                                <td>${moeda(produto.valor)}</td>
                                                                      <td>
                                                                              <div class="acoes">
                                                                                        <button class="editar" onclick="alterarValor(${indice})">Valor</button>
                                                                                                  <button class="editar" onclick="alterarQuantidade(${indice})">Qtd.</button>
                                                                                                            <button class="remover" onclick="removerProduto(${indice})">Excluir</button>
                                                                                                                    </div>
                                                                                                                          </td>
                                                                                                                              `;

                                                                                                                                  lista.appendChild(linha);
                                                                                                                                    });

                                                                                                                                      const unidades = produtos.reduce(
                                                                                                                                          (total, produto) => total + Number(produto.quantidade), 0
                                                                                                                                            );

                                                                                                                                              resumo.textContent =
                                                                                                                                                  `Produtos cadastrados: ${produtos.length} | Unidades em estoque: ${unidades}`;
                                                                                                                                                  }

                                                                                                                                                  form.addEventListener("submit", function(evento) {
                                                                                                                                                    evento.preventDefault();

                                                                                                                                                      const codigo = document.getElementById("codigo").value.trim();
                                                                                                                                                        const descricao = document.getElementById("descricao").value.trim();
                                                                                                                                                          const quantidade = Number(document.getElementById("quantidade").value);
                                                                                                                                                            const valor = Number(document.getElementById("valor").value);

                                                                                                                                                              if (!codigo || !descricao || quantidade < 0 || valor < 0 ||
                                                                                                                                                                    !Number.isFinite(quantidade) || !Number.isFinite(valor)) {
                                                                                                                                                                        mensagem.textContent = "Preencha os campos com valores válidos.";
                                                                                                                                                                            return;
                                                                                                                                                                              }

                                                                                                                                                                                const codigoExiste = produtos.some(
                                                                                                                                                                                    produto => produto.codigo.toLowerCase() === codigo.toLowerCase()
                                                                                                                                                                                      );

                                                                                                                                                                                        if (codigoExiste) {
                                                                                                                                                                                            mensagem.textContent = "Já existe um produto com esse código.";
                                                                                                                                                                                                return;
                                                                                                                                                                                                  }

                                                                                                                                                                                                    produtos.push({ codigo, descricao, quantidade, valor });

                                                                                                                                                                                                      salvar();
                                                                                                                                                                                                        mostrarProdutos();
                                                                                                                                                                                                          form.reset();
                                                                                                                                                                                                            mensagem.textContent = "Produto cadastrado com sucesso!";
                                                                                                                                                                                                            });

                                                                                                                                                                                                            function alterarValor(indice) {
                                                                                                                                                                                                              const resposta = prompt("Digite o novo valor do produto (R$):");

                                                                                                                                                                                                                if (resposta === null || resposta.trim() === "") return;

                                                                                                                                                                                                                  const valor = Number(resposta.replace(",", "."));

                                                                                                                                                                                                                    if (!Number.isFinite(valor) || valor < 0) {
                                                                                                                                                                                                                        alert("Digite um valor válido.");
                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                produtos[indice].valor = valor;
                                                                                                                                                                                                                                  salvar();
                                                                                                                                                                                                                                    mostrarProdutos();
                                                                                                                                                                                                                                      mensagem.textContent = "Valor atualizado com sucesso!";
                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                      function alterarQuantidade(indice) {
                                                                                                                                                                                                                                        const resposta = prompt("Digite a nova quantidade em estoque:");

                                                                                                                                                                                                                                          if (resposta === null || resposta.trim() === "") return;

                                                                                                                                                                                                                                            const quantidade = Number(resposta);

                                                                                                                                                                                                                                              if (!Number.isInteger(quantidade) || quantidade < 0) {
                                                                                                                                                                                                                                                  alert("Digite uma quantidade inteira válida.");
                                                                                                                                                                                                                                                      return;
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                          produtos[indice].quantidade = quantidade;
                                                                                                                                                                                                                                                            salvar();
                                                                                                                                                                                                                                                              mostrarProdutos();
                                                                                                                                                                                                                                                                mensagem.textContent = "Quantidade atualizada com sucesso!";
                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                function removerProduto(indice) {
                                                                                                                                                                                                                                                                  if (!confirm("Deseja excluir este produto?")) return;

                                                                                                                                                                                                                                                                    produtos.splice(indice, 1);
                                                                                                                                                                                                                                                                      salvar();
                                                                                                                                                                                                                                                                        mostrarProdutos();
                                                                                                                                                                                                                                                                          mensagem.textContent = "Produto excluído.";
                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                          mostrarProdutos();
                                                                                                                                                                                                                                                                          