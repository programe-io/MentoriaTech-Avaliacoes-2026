let codigos = [];
let descricoes = [];
let quantidades = [];
let valores = [];

function cadastrar() {
  let codigo = document.getElementById("codigo").value;
    let descricao = document.getElementById("descricao").value;
      let quantidade = Number(document.getElementById("quantidade").value);
        let valor = Number(document.getElementById("valor").value);

          if (codigo == "" || descricao == "") {
              alert("Preencha código e descrição!");
                  return;
                    }

                      codigos.push(codigo);
                        descricoes.push(descricao);
                          quantidades.push(quantidade);
                            valores.push(valor);

                              listar();

                                document.getElementById("codigo").value = "";
                                  document.getElementById("descricao").value = "";
                                    document.getElementById("quantidade").value = "";
                                      document.getElementById("valor").value = "";
                                      }

                                      function listar() {
                                        let lista = document.getElementById("lista");
                                          let vazio = document.getElementById("vazio");
                                            lista.innerHTML = "";

                                              if (codigos.length == 0) {
                                                  vazio.style.display = "block";
                                                    } else {
                                                        vazio.style.display = "none";
                                                          }

                                                            for (let i = 0; i < codigos.length; i++) {
                                                                lista.innerHTML += "<tr>" +
                                                                      "<td>" + codigos[i] + "</td>" +
                                                                            "<td>" + descricoes[i] + "</td>" +
                                                                                  "<td>" + quantidades[i] + "</td>" +
                                                                                        "<td>R$ " + valores[i] + "</td>" +
                                                                                              "<td>" +
                                                                                                      "<button style='background:#f0a500' onclick='alterarValor(" + i + ")'>Valor</button> " +
                                                                                                              "<button style='background:#0a2a4a' onclick='alterarQuantidade(" + i + ")'>Qtd</button>" +
                                                                                                                    "</td>" +
                                                                                                                        "</tr>";
                                                                                                                          }
                                                                                                                          }