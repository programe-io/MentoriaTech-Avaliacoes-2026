let tarefas = [];

const codigo = document.getElementById("codigo");
const titulo = document.getElementById("titulo");
const prioridade = document.getElementById("prioridade");
const resultado = document.getElementById("resultado");

document.getElementById("btCadastrar").onclick = Cadastrar;
document.getElementById("btListar").onclick = Listar;
document.getElementById("btConcluir").onclick = Concluir;
document.getElementById("btAlterar").onclick = Alterar;

// Cadastrar tarefa
function Cadastrar() {

    if (titulo.value.trim().length < 5) {
            alert("O título deve ter no mínimo 5 caracteres!");
                    return;
                        }

                            if (prioridade.value == "") {
                                    alert("Selecione uma prioridade!");
                                            return;
                                                }

                                                    if (tarefas.some(t => t.codigo == Number(codigo.value))) {
                                                            alert("Esse código já existe!");
                                                                    return;
                                                                        }

                                                                            if (codigo.value == "" || Number(codigo.value) <= 0) {
                                                                                    alert("Digite um código válido!");
                                                                                            return;
                                                                                                }

                                                                                                    let novaTarefa = {
                                                                                                            codigo: Number(codigo.value),
                                                                                                                    titulo: titulo.value.trim(),
                                                                                                                            prioridade: Number(prioridade.value),
                                                                                                                                    status: false
                                                                                                                                        };

                                                                                                                                            tarefas.push(novaTarefa);

                                                                                                                                                alert("Tarefa cadastrada!");

                                                                                                                                                    codigo.value = "";
                                                                                                                                                        titulo.value = "";
                                                                                                                                                            prioridade.value = "";

                                                                                                                                                                Listar();
                                                                                                                                                                }

                                                                                                                                                                // Listar tarefas
                                                                                                                                                                function Listar() {

                                                                                                                                                                    resultado.innerHTML = "";

                                                                                                                                                                        if (tarefas.length == 0) {
                                                                                                                                                                                resultado.innerHTML = "Nenhuma tarefa cadastrada.";
                                                                                                                                                                                        return;
                                                                                                                                                                                            }

                                                                                                                                                                                                for (let tarefa of tarefas) {

                                                                                                                                                                                                        let div = document.createElement("div");
                                                                                                                                                                                                                div.className = "tarefa";

                                                                                                                                                                                                                        if (tarefa.status == true) {
                                                                                                                                                                                                                                    div.classList.add("concluida");
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                    div.innerHTML =
                                                                                                                                                                                                                                                                "<p>Código: " + tarefa.codigo + "</p>" +
                                                                                                                                                                                                                                                                            "<p>Título: " + tarefa.titulo + "</p>" +
                                                                                                                                                                                                                                                                                        "<p>Prioridade: " + tarefa.prioridade + "</p>" +
                                                                                                                                                                                                                                                                                                    "<p>Status: " +
                                                                                                                                                                                                                                                                                                                (tarefa.status ? "Concluída" : "Pendente") +
                                                                                                                                                                                                                                                                                                                            "</p>";

                                                                                                                                                                                                                                                                                                                                    resultado.appendChild(div);
                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                        // Marcar tarefa como concluída
                                                                                                                                                                                                                                                                                                                                        function Concluir() {

                                                                                                                                                                                                                                                                                                                                            let cod = Number(prompt("Digite o código da tarefa:"));

                                                                                                                                                                                                                                                                                                                                                let tarefa = tarefas.find(t => t.codigo == cod);

                                                                                                                                                                                                                                                                                                                                                    if (tarefa) {
                                                                                                                                                                                                                                                                                                                                                            tarefa.status = true;

                                                                                                                                                                                                                                                                                                                                                                    alert("Tarefa concluída!");

                                                                                                                                                                                                                                                                                                                                                                            Listar();

                                                                                                                                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                                                                                                                                        alert("Tarefa não encontrada!");
                                                                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                            // Alterar prioridade
                                                                                                                                                                                                                                                                                                                                                                                            function Alterar() {

                                                                                                                                                                                                                                                                                                                                                                                                let cod = Number(prompt("Digite o código da tarefa:"));

                                                                                                                                                                                                                                                                                                                                                                                                    let tarefa = tarefas.find(t => t.codigo == cod);

                                                                                                                                                                                                                                                                                                                                                                                                        if (!tarefa) {
                                                                                                                                                                                                                                                                                                                                                                                                                alert("Tarefa não encontrada!");
                                                                                                                                                                                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                                                let novaPrioridade = prompt(
                                                                                                                                                                                                                                                                                                                                                                                                                                        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
                                                                                                                                                                                                                                                                                                                                                                                                                                            );

                                                                                                                                                                                                                                                                                                                                                                                                                                                if (novaPrioridade === null) {
                                                                                                                                                                                                                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                                                                                if (
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        novaPrioridade != "1" &&
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                novaPrioridade != "2" &&
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        novaPrioridade != "3"
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            ) {
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    alert("Prioridade inválida!");
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    tarefa.prioridade = Number(novaPrioridade);

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        alert("Prioridade alterada!");

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            Listar();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            }