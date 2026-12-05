// tarefas.js - Lista de Tarefas

const input = document.getElementById("novaTarefa");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

let tarefas = [];

function atualizarTela() {
    lista.innerHTML = "";

        tarefas.forEach(function(tarefa, index) {
                const li = document.createElement("li");
                        li.textContent = tarefa.texto;

                                if (tarefa.feita) {
                                            li.style.textDecoration = "line-through";
                                                        li.style.opacity = "0.6";
                                                                }

                                                                        // Clicar na tarefa = marcar como feita
                                                                                li.addEventListener("click", function() {
                                                                                            tarefas[index].feita = !tarefas[index].feita;
                                                                                                        atualizarTela();
                                                                                                                });

                                                                                                                        // Botão de apagar
                                                                                                                                const btnApagar = document.createElement("button");
                                                                                                                                        btnApagar.textContent = "❌";
                                                                                                                                                btnApagar.style.marginLeft = "10px";
                                                                                                                                                        btnApagar.addEventListener("click", function(e) {
                                                                                                                                                                    e.stopPropagation();
                                                                                                                                                                                tarefas.splice(index, 1);
                                                                                                                                                                                            atualizarTela();
                                                                                                                                                                                                    });

                                                                                                                                                                                                            li.appendChild(btnApagar);
                                                                                                                                                                                                                    lista.appendChild(li);
                                                                                                                                                                                                                        });

                                                                                                                                                                                                                            const feitas = tarefas.filter(t => t.feita).length;
                                                                                                                                                                                                                                contador.textContent = "Total: " + tarefas.length + " | Feitas: " + feitas;
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                botao.addEventListener("click", function() {
                                                                                                                                                                                                                                    const texto = input.value.trim();

                                                                                                                                                                                                                                        if (texto === "") {
                                                                                                                                                                                                                                                alert("⚠️ Digita uma tarefa primeiro!");
                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                tarefas.push({ texto: texto, feita: false });
                                                                                                                                                                                                                                                                    input.value = "";
                                                                                                                                                                                                                                                                        input.focus();
                                                                                                                                                                                                                                                                            atualizarTela();
                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                            input.addEventListener("keypress", function(e) {
                                                                                                                                                                                                                                                                                if (e.key === "Enter") {
                                                                                                                                                                                                                                                                                        botao.click();
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                            atualizarTela();