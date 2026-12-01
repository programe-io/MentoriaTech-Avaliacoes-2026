function adicionar() {
      let texto = document.getElementById("tarefa").value;
        
          if (texto == "") {
              alert("Digite uma tarefa primeiro!");
                  return;
                    }

                      let li = document.createElement("li");
                        li.innerHTML = "✅ " + texto;
                          
                            document.getElementById("lista").appendChild(li);
                              document.getElementById("tarefa").value = "";
                                alert("Tarefa adicionada, Hellen!");
                                }
}