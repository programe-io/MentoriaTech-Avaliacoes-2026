
let produtos = [];

function cadastrar() {

    let codigo = document.getElementById("codigo").value;
        let descricao = document.getElementById("descricao").value;
            let quantidade = Number(document.getElementById("quantidade").value);
                let valor = Number(document.getElementById("valor").value);

                    if (codigo === "" || descricao === "" ||
                            document.getElementById("quantidade").value === "" ||
                                    document.getElementById("valor").value === "" ||
                                            quantidade < 0 || valor < 0) {

                                                    alert("Preencha todos os campos corretamente!");
                                                            return;
                                                                }

                                                                    if (produtos.some(p => p.codigo === codigo)) {
                                                                            alert("Esse código já está cadastrado!");
                                                                                    return;
                                                                                        }

                                                                                            produtos.push({
                                                                                                    codigo,
                                                                                                            descricao,
                                                                                                                    quantidade,
                                                                                                                            valor
                                                                                                                                });

                                                                                                                                    alert("Produto cadastrado com sucesso!");

                                                                                                                                        limparCampos();
                                                                                                                                            listar();
                                                                                                                                            }

                                                                                                                                            function listar() {

                                                                                                                                                let lista = document.getElementById("lista");

                                                                                                                                                    lista.innerHTML = "";

                                                                                                                                                        produtos.forEach((produto, index) => {

                                                                                                                                                                let div = document.createElement("div");
                                                                                                                                                                        div.className = "produto";

                                                                                                                                                                                let titulo = document.createElement("h3");
                                                                                                                                                                                        titulo.textContent = produto.descricao;

                                                                                                                                                                                                let detalhes = document.createElement("p");
                                                                                                                                                                                                        detalhes.textContent =
                                                                                                                                                                                                                    `Código: ${produto.codigo} | Quantidade: ${produto.quantidade} | Valor: R$ ${produto.valor.toFixed(2)}`;

                                                                                                                                                                                                                            let alterarValor = document.createElement("button");
                                                                                                                                                                                                                                    alterarValor.textContent = "Alterar Valor";
                                                                                                                                                                                                                                            alterarValor.onclick = () => mudarValor(index);

                                                                                                                                                                                                                                                    let alterarQuantidade = document.createElement("button");
                                                                                                                                                                                                                                                            alterarQuantidade.textContent = "Alterar Quantidade";
                                                                                                                                                                                                                                                                    alterarQuantidade.onclick = () => mudarQuantidade(index);

                                                                                                                                                                                                                                                                            let excluir = document.createElement("button");
                                                                                                                                                                                                                                                                                    excluir.textContent = "Excluir";
                                                                                                                                                                                                                                                                                            excluir.className = "excluir";
                                                                                                                                                                                                                                                                                                    excluir.onclick = () => remover(index);

                                                                                                                                                                                                                                                                                                            div.append(titulo, detalhes, alterarValor,
                                                                                                                                                                                                                                                                                                                               alterarQuantidade, excluir);

                                                                                                                                                                                                                                                                                                                                       lista.appendChild(div);
                                                                                                                                                                                                                                                                                                                                           });
                                                                                                                                                                                                                                                                                                                                           }

                                                                                                                                                                                                                                                                                                                                           function mudarValor(index) {

                                                                                                                                                                                                                                                                                                                                               let novoValor = prompt("Digite o novo valor:");

                                                                                                                                                                                                                                                                                                                                                   if (novoValor === null || novoValor.trim() === "") return;

                                                                                                                                                                                                                                                                                                                                                       novoValor = Number(novoValor);

                                                                                                                                                                                                                                                                                                                                                           if (!Number.isFinite(novoValor) || novoValor < 0) {
                                                                                                                                                                                                                                                                                                                                                                   alert("Digite um valor válido!");
                                                                                                                                                                                                                                                                                                                                                                           return;
                                                                                                                                                                                                                                                                                                                                                                               }

                                                                                                                                                                                                                                                                                                                                                                                   produtos[index].valor = novoValor;

                                                                                                                                                                                                                                                                                                                                                                                       listar();
                                                                                                                                                                                                                                                                                                                                                                                       }

                                                                                                                                                                                                                                                                                                                                                                                       function mudarQuantidade(index) {

                                                                                                                                                                                                                                                                                                                                                                                           let novaQuantidade = prompt("Digite a nova quantidade:");

                                                                                                                                                                                                                                                                                                                                                                                               if (novaQuantidade === null || novaQuantidade.trim() === "") return;

                                                                                                                                                                                                                                                                                                                                                                                                   novaQuantidade = Number(novaQuantidade);

                                                                                                                                                                                                                                                                                                                                                                                                       if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
                                                                                                                                                                                                                                                                                                                                                                                                               alert("Digite uma quantidade válida!");
                                                                                                                                                                                                                                                                                                                                                                                                                       return;
                                                                                                                                                                                                                                                                                                                                                                                                                           }

                                                                                                                                                                                                                                                                                                                                                                                                                               produtos[index].quantidade = novaQuantidade;

                                                                                                                                                                                                                                                                                                                                                                                                                                   listar();
                                                                                                                                                                                                                                                                                                                                                                                                                                   }

                                                                                                                                                                                                                                                                                                                                                                                                                                   function remover(index) {

                                                                                                                                                                                                                                                                                                                                                                                                                                       produtos.splice(index, 1);

                                                                                                                                                                                                                                                                                                                                                                                                                                           listar();
                                                                                                                                                                                                                                                                                                                                                                                                                                           }

                                                                                                                                                                                                                                                                                                                                                                                                                                           function limparCampos() {

                                                                                                                                                                                                                                                                                                                                                                                                                                               document.getElementById("codigo").value = "";
                                                                                                                                                                                                                                                                                                                                                                                                                                                   document.getElementById("descricao").value = "";
                                                                                                                                                                                                                                                                                                                                                                                                                                                       document.getElementById("quantidade").value = "";
                                                                                                                                                                                                                                                                                                                                                                                                                                                           document.getElementById("valor").value = "";
                                                                                                                                                                                                                                                                                                                                                                                                                                                           }
                                                                                                                                                                                                                                                                                                                                                                                                                                                           