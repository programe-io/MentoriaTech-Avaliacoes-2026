const form = document.querySelector("#form-tarefa");
const input = document.querySelector("#input-tarefa");
const lista = document.querySelector("#lista-tarefas");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

    const texto = input.value.trim();
      if (texto === "") return;

        const item = document.createElement("li");

          const span = document.createElement("span");
            span.textContent = texto;
              span.addEventListener("click", function () {
                  item.classList.toggle("concluida");
                    });

                      const btnRemover = document.createElement("button");
                        btnRemover.textContent = "Excluir";
                          btnRemover.classList.add("btn-remover");
                            btnRemover.addEventListener("click", function () {
                                item.remove();
                                  });

                                    item.appendChild(span);
                                      item.appendChild(btnRemover);
                                        lista.appendChild(item);

                                          input.value = "";
                                            input.focus();
                                            });
                                            