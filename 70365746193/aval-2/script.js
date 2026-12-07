Ativar as notificações na área de trabalho para o E-mail de SEDUC - Secretaria de Estado da Educação do Piauí.
   OK  Agora não(a)

2 de 97
2 Avaliação
Caixa de entrada
Santana Janaria de Sousa <santana.janaria@professor.edu.pi.gov.br>
Anexos
10:14 (há 45 minutos)
para mim, luiz.vasconcelos.2008, marinna.alencar, mario.coimbra, mikael.santos.2010, natalia.vasconcelos, pedro.aurelio, samuel.guilherme, sara.thayssa, stephanny.carvalho, taynara.luzia, wallify.carvalho, yasmim.maria.2009


 3 anexos
  •  Verificados pelo Gmail
	
Pause as notificações para dispositivos móveis enquanto você estiver usando este dispositivo
Se você quiser pausar as notificações para dispositivos móveis do Chat enquanto estiver usando este dispositivo, deixe o navegador detectar se ele está ativo ou não. Clique em Continuar e depois em Permitir quando vir uma solicitação do navegador.

2 Avaliacao- Java Script.txt
100%
const readline = require('readline');

// Configuração para ler entradas do teclado no terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função auxiliar para usar perguntas com async/await
const perguntar = (texto) => {
  return new Promise((resolve) => rl.question(texto, resolve));
};

// Banco de dados em memória
let tarefas = [];
let proximoCodigo = 1;

// 1. Cadastrar nova tarefa
async function cadastrarTarefa() {
  console.log('\n--- CADASTRAR NOVA TAREFA ---');
  
  const titulo = await perguntar('Título da tarefa (mínimo 5 caracteres): ');
  if (titulo.trim().length < 5) {
    console.log('❌ Erro: O título deve ter no mínimo 5 caracteres.');
    return;
  }

  const prioridadeInput = await perguntar('Prioridade [1 - Alta | 2 - Média | 3 - Baixa]: ');
  const prioridade = Number(prioridadeInput);
  if (![1, 2, 3].includes(prioridade)) {
    console.log('❌ Erro: A prioridade deve ser 1, 2 ou 3.');
    return;
  }

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade: prioridade,
    concluida: false
  };

  tarefas.push(novaTarefa);
  console.log(`✅ Tarefa "${novaTarefa.titulo}" cadastrada com sucesso! (Código: ${novaTarefa.codigo})`);
}

// 2. Listar tarefas cadastradas
function listarTarefas() {
  console.log('\n--- LISTA DE TAREFAS ---');
  
  if (tarefas.length === 0) {
    console.log('Nenhuma tarefa cadastrada no momento.');
    return;
  }

  const mapaPrioridade = { 1: 'Alta', 2: 'Média', 3: 'Baixa' };

  tarefas.forEach((tarefa) => {
    const status = tarefa.concluida ? '✅ Concluída' : '⏳ Pendente';
    console.log(
      `[${tarefa.codigo}] ${tarefa.titulo} | Prioridade: ${mapaPrioridade[tarefa.prioridade]} | Status: ${status}`
    );
  });
}

// 3. Marcar tarefa como concluída
async function concluirTarefa() {
  console.log('\n--- CONCLUIR TAREFA ---');
  listarTarefas();
  if (tarefas.length === 0) return;

  const codigo = Number(await perguntar('\nDigite o código da tarefa para concluir: '));
  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    console.log('❌ Erro: Tarefa não encontrada.');
    return;
  }

  if (tarefa.concluida) {
    console.log('⚠️ Esta tarefa já está concluída.');
    return;
  }

  tarefa.concluida = true;
  console.log(`✅ Tarefa "${tarefa.titulo}" marcada como concluída!`);
}

// 4. Alterar prioridade de uma tarefa
async function alterarPrioridade() {
  console.log('\n--- ALTERAR PRIORIDADE ---');
  listarTarefas();
  if (tarefas.length === 0) return;

  const codigo = Number(await perguntar('\nDigite o código da tarefa: '));
  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    console.log('❌ Erro: Tarefa não encontrada.');
    return;
  }

  const novaPrioridade = Number(
    await perguntar('Nova prioridade [1 - Alta | 2 - Média | 3 - Baixa]: ')
  );

  if (![1, 2, 3].includes(novaPrioridade)) {
    console.log('❌ Erro: A prioridade deve ser um valor entre 1 e 3.');
    return;
  }

  tarefa.prioridade = novaPrioridade;
  console.log(`✅ Prioridade da tarefa "${tarefa.titulo}" atualizada!`);
}

// Menu principal
async function menu() {
  let executando = true;

  while (executando) {
    console.log('\n===============================');
    console.log('   GERENCIADOR DE TAREFAS');
    console.log('===============================');
    console.log('1 - Cadastrar nova tarefa');
    console.log('2 - Listar tarefas');
    console.log('3 - Marcar tarefa como concluída');
    console.log('4 - Alterar prioridade');
    console.log('0 - Sair');

    const opcao = await perguntar('\nEscolha uma opção: ');

    switch (opcao.trim()) {
      case '1':
        await cadastrarTarefa();
        break;
      case '2':
        listarTarefas();
        break;
      case '3':
        await concluirTarefa();
        break;
      case '4':
        await alterarPrioridade();
        break;
      case '0':
        executando = false;
        console.log('Encerrando o sistema...');
        break;
      default:
        console.log('❌ Opção inválida! Tente novamente.');
    }
  }

  rl.close();
}

// Inicia o programa
menu();