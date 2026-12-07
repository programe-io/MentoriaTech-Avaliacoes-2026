import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

// Classe que representa o Produto (equivale ao objeto da aula)
class Produto {
    private int codigo;
    private String descricao;
    private int quantidade;
    private double valor;

    public Produto(int codigo, String descricao, int quantidade, double valor) {
        this.codigo = codigo;
        this.descricao = descricao;
        this.quantidade = quantidade;
        this.valor = valor;
    }

    public int getCodigo() {
        return codigo;
    }

    public String getDescricao() {
        return descricao;
    }

    public int getQuantidade() {
        return quantidade;
    }

    public void setQuantidade(int quantidade) {
        this.quantidade = quantidade;
    }

    public double getValor() {
        return valor;
    }

    public void setValor(double valor) {
        this.valor = valor;
    }

    @Override
    public String toString() {
        return String.format("Cód: %d | %s | Qtd: %d | Valor: R$ %.2f",
                codigo, descricao, quantidade, valor);
    }
}

// Classe principal do sistema
public class EstoqueApp {
    private static List<Produto> produtos = new ArrayList<>();
    private static int proximoCodigo = 1;

    // 1. Validação dos dados do produto
    public static void validarProduto(String descricao, int quantidade, double valor) {
        if (descricao == null || descricao.trim().length() < 5) {
            throw new IllegalArgumentException("Descrição deve ter, no mínimo, cinco caracteres.");
        }
        if (quantidade < 1) {
            throw new IllegalArgumentException("Quantidade deve ser maior que zero.");
        }
        if (valor < 0) {
            throw new IllegalArgumentException("Valor deve ser maior ou igual a zero.");
        }
    }

    // 2. CREATE - Cadastrar produto
    public static void cadastrarProduto(String descricao, int quantidade, double valor) {
        validarProduto(descricao, quantidade, valor);
        Produto novoProduto = new Produto(proximoCodigo++, descricao.trim(), quantidade, valor);
        produtos.add(novoProduto);
        System.out.println("Produto cadastrado com sucesso! Código: " + novoProduto.getCodigo());
    }

    // 3. READ - Listar produtos
    public static void listarProdutos() {
        System.out.println("\n=== LISTA DE PRODUTOS NO ESTOQUE ===");
        if (produtos.isEmpty()) {
            System.out.println("Nenhum produto cadastrado.");
        } else {
            for (Produto p : produtos) {
                System.out.println(p);
            }
        }
        System.out.println("====================================\n");
    }

    // Método auxiliar de busca (equivale ao .find() do JavaScript)
    private static Produto buscarPorCodigo(int codigo) {
        for (Produto p : produtos) {
            if (p.getCodigo() == codigo) {
                return p;
            }
        }
        return null;
    }

    // 4. UPDATE - Atualizar valor (substituição)
    public static void atualizarValor(int codigoProduto, double novoValor) {
        if (novoValor < 0) {
            throw new IllegalArgumentException("Valor deve ser maior ou igual a zero.");
        }
        Produto produto = buscarPorCodigo(codigoProduto);
        if (produto == null) {
            throw new IllegalArgumentException("Produto não encontrado.");
        }
        produto.setValor(novoValor);
        System.out.println("Valor atualizado com sucesso!");
    }

    // 5. UPDATE - Atualizar quantidade (soma/subtração ao estoque)
    public static void atualizarQuantidade(int codigoProduto, int movimentacao) {
        Produto produto = buscarPorCodigo(codigoProduto);
        if (produto == null) {
            throw new IllegalArgumentException("Produto não encontrado.");
        }
        if (produto.getQuantidade() + movimentacao < 0) {
            throw new IllegalArgumentException("Estoque insuficiente para essa saída.");
        }
        produto.setQuantidade(produto.getQuantidade() + movimentacao);
        System.out.println("Quantidade atualizada! Novo saldo: " + produto.getQuantidade());
    }

    // 6. DELETE - Remover produto
    public static void removerProduto(int codigoProduto) {
        Produto produto = buscarPorCodigo(codigoProduto);
        if (produto == null) {
            throw new IllegalArgumentException("Produto não encontrado.");
        }
        produtos.remove(produto);
        System.out.println("Produto \"" + produto.getDescricao() + "\" removido com sucesso!");
    }

    // Menu interativo no terminal do VS Code
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int opcao = -1;

        while (opcao != 0) {
            System.out.println("--- SISTEMA DE ESTOQUE ---");
            System.out.println("1. Cadastrar produto");
            System.out.println("2. Listar produtos");
            System.out.println("3. Atualizar valor");
            System.out.println("4. Atualizar quantidade (entrada/saída)");
            System.out.println("5. Remover produto");
            System.out.println("0. Sair");
            System.out.print("Escolha uma opção: ");

            try {
                opcao = Integer.parseInt(scanner.nextLine());

                switch (opcao) {
                    case 1:
                        System.out.print("Descrição (mín. 5 letras): ");
                        String desc = scanner.nextLine();
                        System.out.print("Quantidade inicial: ");
                        int qtd = Integer.parseInt(scanner.nextLine());
                        System.out.print("Valor unitário (use ponto, ex: 99.90): ");
                        double val = Double.parseDouble(scanner.nextLine());
                        cadastrarProduto(desc, qtd, val);
                        break;

                    case 2:
                        listarProdutos();
                        break;

                    case 3:
                        System.out.print("Código do produto: ");
                        int codVal = Integer.parseInt(scanner.nextLine());
                        System.out.print("Novo valor: ");
                        double novoVal = Double.parseDouble(scanner.nextLine());
                        atualizarValor(codVal, novoVal);
                        break;

                    case 4:
                        System.out.print("Código do produto: ");
                        int codQtd = Integer.parseInt(scanner.nextLine());
                        System.out.print("Quantidade a adicionar (ou negativo para saída, ex: -2): ");
                        int mov = Integer.parseInt(scanner.nextLine());
                        atualizarQuantidade(codQtd, mov);
                        break;

                    case 5:
                        System.out.print("Código do produto para remover: ");
                        int codRem = Integer.parseInt(scanner.nextLine());
                        removerProduto(codRem);
                        break;

                    case 0:
                        System.out.println("Encerrando o sistema...");
                        break;

                    default:
                        System.out.println("Opção inválida!");
                }
            } catch (NumberFormatException e) {
                System.out.println("Erro: Digite um número válido.");
            } catch (IllegalArgumentException e) {
                System.out.println("Erro: " + e.getMessage());
            }
            System.out.println();
        }
        scanner.close();
    }
}
