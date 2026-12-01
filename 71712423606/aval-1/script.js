
class SistemaEstoque {
    constructor() {
        this.produtos = [];
    }

    cadastrar(nome, quantidade, preco) {
        const produto = {
            id: this.produtos.length + 1,
            nome,
            quantidade,
            preco
        };

        this.produtos.push(produto);
        console.log("Produto cadastrado com sucesso!");
    }

    listar() {
        console.log("\n=== ESTOQUE ===");

        if (this.produtos.length === 0) {
            console.log("Estoque vazio.");
            return;
        }

        this.produtos.forEach(produto => {
            console.log(
                `ID: ${produto.id} | Nome: ${produto.nome} | Quantidade: ${produto.quantidade} | Preço: R$ ${produto.preco.toFixed(2)}`
            );
        });
    }

    entrada(id, quantidade) {
        const produto = this.produtos.find(p => p.id === id);

        if (!produto || quantidade <= 0) {
            console.log("Produto ou quantidade inválida.");
            return;
        }

        produto.quantidade += quantidade;
        console.log("Entrada registrada!");
    }

    saida(id, quantidade) {
        const produto = this.produtos.find(p => p.id === id);

        if (!produto || quantidade <= 0) {
            console.log("Produto ou quantidade inválida.");
            return;
        }

        if (produto.quantidade < quantidade) {
            console.log("Estoque insuficiente!");
            return;
        }

        produto.quantidade -= quantidade;
        console.log("Saída registrada!");
    }

    pesquisar(nome) {
        const resultado = this.produtos.filter(p =>
            p.nome.toLowerCase().includes(nome.toLowerCase())
        );

        console.log("Resultado da pesquisa:", resultado);
    }

    excluir(id) {
        const tamanho = this.produtos.length;

        this.produtos = this.produtos.filter(p => p.id !== id);

        if (this.produtos.length === tamanho) {
            console.log("Produto não encontrado.");
        } else {
            console.log("Produto excluído!");
        }
    }

    valorTotal() {
        const total = this.produtos.reduce(
            (soma, p) => soma + p.quantidade * p.preco,
            0
        );

        console.log(`Valor total do estoque: R$ ${total.toFixed(2)}`);
    }
}

// Criando o sistema
const estoque = new SistemaEstoque();

// Cadastrando produtos
estoque.cadastrar("Notebook", 10, 3500);
estoque.cadastrar("Mouse", 20, 50);
estoque.cadastrar("Teclado", 15, 120);

// Listando produtos
estoque.listar();

// Registrando entrada
estoque.entrada(1, 5);

// Registrando saída
estoque.saida(2, 3);

// Pesquisando produto
estoque.pesquisar("Mouse");

// Exibindo valor total
estoque.valorTotal();

// Excluindo produto
estoque.excluir(3);

// Listando estoque atualizado
estoque.listar();
