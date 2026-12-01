
class GerenciadorTarefas {
    constructor() {
        this.tarefas = [];
        this.proximoId = 1;
    }

    adicionar(descricao) {
        const tarefa = {
            id: this.proximoId++,
            descricao: descricao,
            concluida: false
        };

        this.tarefas.push(tarefa);
        console.log("Tarefa adicionada com sucesso!");
    }

    listar() {
        console.log("\n=== LISTA DE TAREFAS ===");

        if (this.tarefas.length === 0) {
            console.log("Nenhuma tarefa cadastrada.");
            return;
        }

        this.tarefas.forEach(tarefa => {
            console.log(
                `ID: ${tarefa.id} | ${tarefa.descricao} | ${tarefa.concluida ? "Concluída" : "Pendente"}`
            );
        });
    }

    concluir(id) {
        const tarefa = this.tarefas.find(t => t.id === id);

        if (!tarefa) {
            console.log("Tarefa não encontrada!");
            return;
        }

        tarefa.concluida = true;
        console.log("Tarefa concluída!");
    }

    excluir(id) {
        const tamanho = this.tarefas.length;

        this.tarefas = this.tarefas.filter(t => t.id !== id);

        if (this.tarefas.length === tamanho) {
            console.log("Tarefa não encontrada!");
        } else {
            console.log("Tarefa excluída com sucesso!");
        }
    }

    pesquisar(descricao) {
        const resultado = this.tarefas.filter(t =>
            t.descricao.toLowerCase().includes(descricao.toLowerCase())
        );

        console.log("\n=== RESULTADO DA PESQUISA ===");
        console.log(resultado);
    }

    pendentes() {
        const lista = this.tarefas.filter(t => !t.concluida);

        console.log("\n=== TAREFAS PENDENTES ===");
        console.log(lista);
    }

    concluidas() {
        const lista = this.tarefas.filter(t => t.concluida);

        console.log("\n=== TAREFAS CONCLUÍDAS ===");
        console.log(lista);
    }
}

// Criando o gerenciador
const gerenciador = new GerenciadorTarefas();

// Adicionando tarefas
gerenciador.adicionar("Estudar JavaScript");
gerenciador.adicionar("Fazer atividade");
gerenciador.adicionar("Organizar o quarto");
gerenciador.adicionar("Ler um livro");

// Listando tarefas
gerenciador.listar();

// Concluindo uma tarefa
gerenciador.concluir(1);

// Pesquisando uma tarefa
gerenciador.pesquisar("JavaScript");

// Listando tarefas pendentes
gerenciador.pendentes();

// Listando tarefas concluídas
gerenciador.concluidas();

// Excluindo uma tarefa
gerenciador.excluir(3);

// Listagem final
gerenciador.listar();
