let fichas = JSON.parse(localStorage.getItem("fichas")) || [];

function mostrar() {
  let lista = document.getElementById("lista");
    lista.innerHTML = "";
      document.getElementById("contador").innerHTML = "Total de fichas: " + fichas.length;

        fichas.forEach(function(ficha, index) {
            let li = document.createElement("li");
                li.innerHTML = "<b>" + ficha.nome + "</b> - " + ficha.idade + " anos<br>Tel: " + ficha.telefone + "<br>Quer: " + ficha.queixa + "<br><button onclick='apagar(" + index + ")'>Apagar</button>";
                    lista.appendChild(li);
                      });
                      }

                      function salvar() {
                        let nome = document.getElementById("nome").value;
                          let idade = document.getElementById("idade").value;
                            let telefone = document.getElementById("telefone").value;
                              let queixa = document.getElementById("queixa").value;

                                if (nome == "" || queixa == "") {
                                    alert("Preencha o nome e o que ela quer fazer!");
                                        return;
                                          }

                                            fichas.push({ nome: nome, idade: idade, telefone: telefone, queixa: queixa });
                                              localStorage.setItem("fichas", JSON.stringify(fichas));

                                                document.getElementById("nome").value = "";
                                                  document.getElementById("idade").value = "";
                                                    document.getElementById("telefone").value = "";
                                                      document.getElementById("queixa").value = "";

                                                        mostrar();
                                                          alert("Ficha da " + nome + " salva com sucesso!");
                                                          }

                                                          function apagar(index) {
                                                            fichas.splice(index, 1);
                                                              localStorage.setItem("fichas", JSON.stringify(fichas));
                                                                mostrar();
                                                                }

                                                                function filtrar() {
                                                                  let texto = document.getElementById("busca").value.toLowerCase();
                                                                    let itens = document.querySelectorAll("li");
                                                                      itens.forEach(function(item) {
                                                                          if (item.innerHTML.toLowerCase().includes(texto)) {
                                                                                item.style.display = "block";
                                                                                    } else {
                                                                                          item.style.display = "none";
                                                                                              }
                                                                                                });
                                                                                                }

                                                                                                mostrar();