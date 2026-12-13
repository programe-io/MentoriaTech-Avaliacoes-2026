
/* =====================================
   GERENCIADOR DE TAREFAS
   ===================================== */

   // Array para guardar todas as tarefas
   let tarefas = [];
   let geradorCodigo = 0;


   // =====================================
   // 1. VALIDAR DADOS DA TAREFA
   // =====================================

   function validarDadosTarefa(titulo, prioridade) {

       if (titulo.length < 5) {
               throw new Error("O titulo deve ter no minimo 5 caracteres");
                   }

                       if (prioridade < 1 || prioridade > 3) {
                               throw new Error("Informe uma prioridade entre 1 e 3");
                                   }
                                   }


                                   // =====================================
                                   // 2. BUSCAR TAREFA
                                   // =====================================

                                   function buscarTarefa(codigoTarefa) {

                                       const tarefaBuscada = tarefas.find(
                                               t => t.codigo === codigoTarefa
                                                   );

                                                       if (!tarefaBuscada) {
                                                               throw new Error("Codigo de tarefa nao encontrado");
                                                                   }

                                                                       return tarefaBuscada;
                                                                       }


                                                                       // =====================================
                                                                       // 3. CADASTRAR TAREFA
                                                                       // =====================================

                                                                       function cadastrarTarefa(titulo, prioridade) {

                                                                           validarDadosTarefa(titulo, prioridade);

                                                                               let tarefa = {
                                                                                       codigo: ++geradorCodigo,
                                                                                               titulo: titulo,
                                                                                                       prioridade: prioridade,
                                                                                                               status: true
                                                                                                                   };

                                                                                                                       tarefas.push(tarefa);
                                                                                                                       }


                                                                                                                       // =====================================
                                                                                                                       // 4. LISTAR TAREFAS
                                                                                                                       // =====================================

                                                                                                                       function listarTarefas() {
                                                                                                                           return tarefas;
                                                                                                                           }


                                                                                                                           // =====================================
                                                                                                                           // 5. CONCLUIR TAREFA
                                                                                                                           // =====================================

                                                                                                                           function concluirTarefa(codigo) {

                                                                                                                               let tarefa = buscarTarefa(codigo);

                                                                                                                                   if (tarefa.status === false) {
                                                                                                                                           throw new Error("Tarefa ja estava como concluida");
                                                                                                                                               }

                                                                                                                                                   tarefa.status = false;
                                                                                                                                                   }


                                                                                                                                                   // =====================================
                                                                                                                                                   // 6. ALTERAR PRIORIDADE
                                                                                                                                                   // =====================================

                                                                                                                                                   function alterarPrioridade(codigo, novaPrioridade) {

                                                                                                                                                       let tarefa = buscarTarefa(codigo);

                                                                                                                                                           validarDadosTarefa(tarefa.titulo, novaPrioridade);

                                                                                                                                                               tarefa.prioridade = novaPrioridade;
                                                                                                                                                               }


                                                                                                                                                               // =====================================
                                                                                                                                                               // 7. EXECUCAO DO PROGRAMA
                                                                                                                                                               // =====================================

                                                                                                                                                               // Cadastrar tarefa
                                                                                                                                                               cadastrarTarefa("Cadastrar Clientes", 1);

                                                                                                                                                               // Mostrar tarefas cadastradas
                                                                                                                                                               console.log(listarTarefas());

                                                                                                                                                               // Alterar prioridade da tarefa
                                                                                                                                                               alterarPrioridade(1, 2);

                                                                                                                                                               // Mostrar resultado atualizado
                                                                                                                                                               console.log(listarTarefas());
                                                                                                                                                               