let botao = document.getElementById("botaoAdicionar");
let campo = document.getElementById("tarefa");
let lista = document.getElementById("lista");
let aviso = document.getElementById("aviso");

botao.addEventListener("click", function() {
  if (campo.value === "") {
      aviso.textContent = "Digite uma tarefa primeiro!";
        } else {
            aviso.textContent = "";
                let item = document.createElement("li");
                    item.textContent = campo.value;
                        lista.appendChild(item);
                            campo.value = "";

                                item.addEventListener("click", function() {
                                      item.remove();
                                          });
                                            }
                                            });