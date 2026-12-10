// 05 - Persistência: busca do localStorage ou começa vazio
let produtos = JSON.parse(localStorage.getItem("estoque")) || [];

const form = document.getElementById("form-produto");
const lista = document.getElementById("lista");

// 02 - Evento de enviar o formulário
form.addEventListener("submit", function(event) {
  event.preventDefault();

    let codigo = document.getElementById("codigo").value.trim();
      let descricao = document.getElementById("descricao").value.trim();
        let quantidade = Number(document.getElementById("quantidade").value);
          let valor = Number(document.getElementById("valor").value);
            let erro = document.getElementById("erro");

              // 03 - Validação de dados
                if (codigo == "" || descricao == "") {
                    erro.textContent = "Preencha código e descrição!";
                        return;
                          }
                            if (quantidade < 0 || valor < 0) {
                                erro.textContent = "Quantidade e valor não podem ser negativos!";
                                    return;
                                      }
                                        if (produtos.find(p => p.codigo == codigo)) {
                                            erro.textContent = "Esse código já existe!";
                                                return;
                                                  }

                                                    erro.textContent = "";
                                                      produtos.push({ codigo, descricao, quantidade, valor });
                                                        salvarERenderizar();