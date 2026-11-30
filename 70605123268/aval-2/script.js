// Desafio Geral - Aula 14: Sistema de estoque de produtos

// Lista de produtos: { codigo, descricao, quantidade, valor }
const produtos = [
  { codigo: "001", descricao: "Teclado mecânico", quantidade: 15, valor: 249.9 },
    { codigo: "002", descricao: "Mouse sem fio", quantidade: 30, valor: 89.9 },
      { codigo: "003", descricao: "Monitor 24 polegadas", quantidade: 8, valor: 899.0 },
        { codigo: "004", descricao: "Headset gamer", quantidade: 12, valor: 159.5 },
          { codigo: "005", descricao: "Webcam Full HD", quantidade: 20, valor: 179.0 },
            { codigo: "006", descricao: "Cabo HDMI 2m", quantidade: 50, valor: 24.9 },
            ];

            const form = document.getElementById("form-produto");
            const lista = document.getElementById("lista");
            const vazio = document.getElementById("vazio");
            const mensagem = document.getElementById("mensagem");

            function mostrarMensagem(texto, erro = false) {
              mensagem.textContent = texto;
                mensagem.classList.toggle("erro", erro);
                }

                function formatarValor(valor) {
                  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
                  }

                  function buscarProduto(codigo) {
                    return produtos.find((p) => p.codigo === codigo);
                    }

                    // Listar os produtos cadastrados
                    function listarProdutos() {
                      lista.innerHTML = "";
                        vazio.hidden = produtos.length > 0;

                          for (const p of produtos) {
                              const linha = document.createElement("tr");

                                  for (const texto of [p.codigo, p.descricao, p.quantidade, formatarValor(p.valor)]) {
                                        const celula = document.createElement("td");
                                              celula.textContent = texto;
                                                    linha.appendChild(celula);
                                                        }

                                                            const acoes = document.createElement("td");

                                                                const btnValor = document.createElement("button");
                                                                    btnValor.type = "button";
                                                                        btnValor.className = "secundario";
                                                                            btnValor.textContent = "Alterar valor";
                                                                                btnValor.addEventListener("click", () => alterarValor(p.codigo));

                                                                                    const btnQtd = document.createElement("button");
                                                                                        btnQtd.type = "button";
                                                                                            btnQtd.className = "secundario";
                                                                                                btnQtd.textContent = "Alterar quantidade";
                                                                                                    btnQtd.addEventListener("click", () => alterarQuantidade(p.codigo));

                                                                                                        acoes.append(btnValor, btnQtd);
                                                                                                            linha.appendChild(acoes);
                                                                                                                lista.appendChild(linha);
                                                                                                                  }
                                                                                                                  }

                                                                                                                  // Cadastrar um novo produto
                                                                                                                  form.addEventListener("submit", (evento) => {
                                                                                                                    evento.preventDefault();

                                                                                                                      const codigo = document.getElementById("codigo").value.trim();
                                                                                                                        const descricao = document.getElementById("descricao").value.trim();
                                                                                                                          const quantidade = parseInt(document.getElementById("quantidade").value);
                                                                                                                            const valor = parseFloat(document.getElementById("valor").value);

                                                                                                                              if (buscarProduto(codigo)) {
                                                                                                                                  mostrarMensagem("Já existe um produto com esse código.", true);
                                                                                                                                      return;
                                                                                                                                        }
                                                                                                                                          if (codigo === "" || descricao === "" || isNaN(quantidade) || quantidade < 0 || isNaN(valor) || valor < 0) {
                                                                                                                                              mostrarMensagem("Dados inválidos. Confira os campos e tente de novo.", true);
                                                                                                                                                  return;
                                                                                                                                                    }

                                                                                                                                                      produtos.push({ codigo, descricao, quantidade, valor });
                                                                                                                                                        form.reset();
                                                                                                                                                          mostrarMensagem("Produto cadastrado com sucesso!");
                                                                                                                                                            listarProdutos();
                                                                                                                                                            });

                                                                                                                                                            // Alterar o valor de um produto
                                                                                                                                                            function alterarValor(codigo) {
                                                                                                                                                              const produto = buscarProduto(codigo);
                                                                                                                                                                const entrada = prompt(`Novo valor para "${produto.descricao}" (R$):`, produto.valor);
                                                                                                                                                                  if (entrada === null) return; // cancelou

                                                                                                                                                                    const novoValor = parseFloat(entrada.replace(",", "."));
                                                                                                                                                                      if (isNaN(novoValor) || novoValor < 0) {
                                                                                                                                                                          mostrarMensagem("Valor inválido.", true);
                                                                                                                                                                              return;
                                                                                                                                                                                }

                                                                                                                                                                                  produto.valor = novoValor;
                                                                                                                                                                                    mostrarMensagem("Valor alterado com sucesso!");
                                                                                                                                                                                      listarProdutos();
                                                                                                                                                                                      }

                                                                                                                                                                                      // Alterar a quantidade de um produto
                                                                                                                                                                                      function alterarQuantidade(codigo) {
                                                                                                                                                                                        const produto = buscarProduto(codigo);
                                                                                                                                                                                          const entrada = prompt(`Nova quantidade para "${produto.descricao}":`, produto.quantidade);
                                                                                                                                                                                            if (entrada === null) return; // cancelou

                                                                                                                                                                                              const novaQuantidade = parseInt(entrada);
                                                                                                                                                                                                if (isNaN(novaQuantidade) || novaQuantidade < 0) {
                                                                                                                                                                                                    mostrarMensagem("Quantidade inválida.", true);
                                                                                                                                                                                                        return;
                                                                                                                                                                                                          }

                                                                                                                                                                                                            produto.quantidade = novaQuantidade;
                                                                                                                                                                                                              mostrarMensagem("Quantidade alterada com sucesso!");
                                                                                                                                                                                                                listarProdutos();
                                                                                                                                                                                                                }

                                                                                                                                                                                                                listarProdutos();