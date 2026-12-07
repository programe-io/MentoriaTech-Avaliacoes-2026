let tarefas=[];
let geradorCodigo=0;
function validarDadosTarefa(titulo,prioridade){ 
    if(titulo.length<5)}
    throw new Erro('O titulo deve tar no minimo 5 caracteres');
    }
    if(prioridade<1|| prioridade>3){ 
        throw new Erro ('informe uma prioridade entre 1 e 3');
    }
    }
    function buscarTarefa(codigoTarefa){ 
        const tarefaBuscada=tarefas.find(=>t.codigo===cdigoTrefa);
        if(!tarefaBuscada)}
        throw new Erro('còdigo de tarefa não encontrado');
        }
        return tarefaBuscada;
        }
        funtion cadastrarTarefa(titulo,prioridade){ 
            validarDadosTarefa(titulo,prioridade);
            let tarefa={ 
                'codigo':++geradorCodigo,
                'titulo':titulo;
                'prioridade':prioridade,
                'status':true
            }
            tarefas.push(tarefa);
        }
        function listarTarefas(){ 
            return tarefas;
        }
        function concluirtarefa(codigo){ 
            let tarefa=buscarTarefa(cadigo);
            if(tarefa.status===false){
                throw new Error('tarefa jà estava como cluida');
                }
                tarefas.status=false;
        }
        function alteraPrioridade(codigo,novaPrioridade){  
            let tarefa=buscarTarefa(codigo);
            validarDadosTarefa(tare.titulo,novaprioridade);
            tarefa.prioridade=navaprioridade;
        }
        cadastrarTarefa('cadastrar Clientes',1);
        consoe.log(listarTarefas());
        alterarprioridade(1,2);
        console.log(listarrefas())