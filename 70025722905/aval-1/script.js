const produtos = [];

const form = document.getElementById("form");
const lista = document.getElementById("lista");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto, erro = true) {
  mensagem.textContent = texto;
    mensagem.style.color = erro ? "#c0392b" : "#00a574";
    }

    // 1) Cadastrar um novo produto
    form.addEventListener("submit", function (evento) {
      evento.preventDefault();

        const codigo = document.getElementById("codigo").value.trim();
          const descricao = document.getElementById("descricao").value.trim();
            const quantidade = Number(document.getElementById("quantidade").value);
              const valor = Number(document.getElementById("valor").value);

                if (produtos.some(function (p) { return p.codigo === codigo; })) {
                    mostrarMensagem("Já existe um produto com esse código!");
                        return;
                          }

                            produtos.push({ codigo, descricao, quantidade, valor });
                              form.reset();
                                mostrarMensagem("Produto cadastrado com sucesso!", false);
                                  listarProdutos();
                                  });

                                  // 2) Listar os produtos cadastrados
                                  function listarProdutos() {
                                    lista.innerHTML = "";

                                      if (produtos.length === 0) {
                                          lista.innerHTML = '<tr><td colspan="4">Nenhum produto cadastrado.</td></tr>';
                                              return;
                                                }

                                                  produtos.forEach(function (p, i) {
                                                      const linha = document.createElement("tr");
                                                          linha.innerHTML =
                                                                "<td>" + p.codigo + "</td>" +
                                                                      "<td>" + p.descricao + "</td>" +
                                                                            "<td>" + p.quantidade +
                                                                                    '<br><input type="number" id="novaQtd' + i + '" min="0" placeholder="Nova">' +
                                                                                            '<button onclick="alterarQuantidade(' + i + ')">Alterar</button></td>' +
                                                                                                  "<td>R$ " + p.valor.toFixed(2) +
                                                                                                          '<br><input type="number" id="novoValor' + i + '" min="0" step="0.01" placeholder="Novo">' +
                                                                                                                  '<button onclick="alterarValor(' + i + ')">Alterar</button></td>';
                                                                                                                      lista.appendChild(linha);
                                                                                                                        });
                                                                                                                        }

                                                                                                                        // 3) Alterar o valor de um produto
                                                                                                                        function alterarValor(i) {
                                                                                                                          const campo = document.getElementById("novoValor" + i);
                                                                                                                            if (campo.value === "" || Number(campo.value) < 0) {
                                                                                                                                mostrarMensagem("Digite um valor válido.");
                                                                                                                                    return;
                                                                                                                                      }
                                                                                                                                        produtos[i].valor = Number(campo.value);
                                                                                                                                          mostrarMensagem("Valor alterado com sucesso!", false);
                                                                                                                                            listarProdutos();
                                                                                                                                            }

                                                                                                                                            // 4) Alterar a quantidade de um produto
                                                                                                                                            function alterarQuantidade(i) {
                                                                                                                                              const campo = document.getElementById("novaQtd" + i);
                                                                                                                                                if (campo.value === "" || Number(campo.value) < 0) {
                                                                                                                                                    mostrarMensagem("Digite uma quantidade válida.");
                                                                                                                                                        return;
                                                                                                                                                          }
                                                                                                                                                            produtos[i].quantidade = Number(campo.value);
                                                                                                                                                              mostrarMensagem("Quantidade alterada com sucesso!", false);
                                                                                                                                                                listarProdutos();
                                                                                                                                                                }

                                                                                                                                                                listarProdutos();