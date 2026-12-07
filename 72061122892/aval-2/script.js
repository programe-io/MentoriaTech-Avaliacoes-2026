import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

// Classe que representa o objeto Tarefa
class Tarefa {
    private int codigo;
    private String titulo;
    private int prioridade;
    private boolean status; // true = em execução | false = concluída

    public Tarefa(int codigo, String titulo, int prioridade) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.prioridade = prioridade;
        this.status = true; // Toda tarefa inicia em execução
    }

    public int getCodigo() {
        return codigo;
    }

    public String getTitulo() {
        return titulo;
    }

    public int getPrioridade() {
        return prioridade;
    }

    public void setPrioridade(int prioridade) {
        this.prioridade = prioridade;
    }

    public boolean isStatus() {
        return status;
    }

    public void setStatus(boolean status) {
        this.status = status;
    }

    @Override
    public String toString() {
        String situacao = status ? "Em execução" : "Concluída";
        String textoPrioridade = switch (prioridade) {
            case 1 -> "1 (Alta)";
            case 2 -> "2 (Média)";
            case 3 -> "3 (Baixa)";
            default -> String.valueOf(prioridade);
        };

        return String.format("Cód: %d | %s | Prioridade: %s | Status: %s",
                codigo, titulo, textoPrioridade, situacao);
    }
}

// Classe principal do Gerenciador de Tarefas
public class GerenciadorTarefasApp {
    private static List<Tarefa> tarefas = new ArrayList<>();
    private static int ultimoCodigo = 0; // Gerador independente iniciado em zero

    // 5. Validação dos dados da tarefa
    public static void validarTarefa(String titulo, int prioridade) {
        if (titulo == null || titulo.trim().length() < 5) {
            throw new IllegalArgumentException("O título deve ter no mínimo cinco caracteres.");
        }
        if (prioridade < 1 || prioridade > 3) {
            throw new IllegalArgumentException("A prioridade deve estar entre 1 e 3.");
        }
    }

    // 6 e 7. Cadastro e modelagem da tarefa
    public static Tarefa cadastrarTarefa(String titulo, int prioridade) {
        validarTarefa(titulo, prioridade);

        ultimoCodigo++; // Incrementa antes de atribuir
        Tarefa novaTarefa = new Tarefa(ultimoCodigo, titulo.trim(), prioridade);
        tarefas.add(novaTarefa);

        return novaTarefa;
    }

    // 8. Listagem (retorna a lista de tarefas)
    public static List<Tarefa> listarTarefas() {
        return tarefas;
    }

    // 9. Busca de tarefa pelo código (equivale ao .find())
    public static Tarefa buscarTarefa(int codigo) {
        for (Tarefa t : tarefas) {
            if (t.getCodigo() == codigo) {
                return t;
            }
        }
        throw new IllegalArgumentException("Tarefa com código " + codigo + " não encontrada.");
    }

    // 10. Conclusão de uma tarefa
    public static Tarefa concluirTarefa(int codigo) {
        Tarefa tarefa = buscarTarefa(codigo);

        if (!tarefa.isStatus()) {
            throw new IllegalArgumentException("A tarefa \"" + tarefa.getTitulo() + "\" já estava concluída.");
        }

        tarefa.setStatus(false);
        return tarefa;
    }

    // 11. Alteração da prioridade (reaproveitando buscarTarefa e validarTarefa)
    public static Tarefa alterarPrioridade(int codigo, int novaPrioridade) {
        Tarefa tarefa = buscarTarefa(codigo);

        validarTarefa(tarefa.getTitulo(), novaPrioridade);

        tarefa.setPrioridade(novaPrioridade);
        return tarefa;
    }

    // Menu interativo no terminal do VS Code
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int opcao = -1;

        while (opcao != 0) {
            System.out.println("--- GERENCIADOR DE TAREFAS ---");
            System.out.println("1. Cadastrar tarefa");
            System.out.println("2. Listar tarefas");
            System.out.println("3. Concluir tarefa");
            System.out.println("4. Alterar prioridade");
            System.out.println("0. Sair");
            System.out.print("Escolha uma opção: ");

            try {
                opcao = Integer.parseInt(scanner.nextLine());

                switch (opcao) {
                    case 1:
                        System.out.print("Título da tarefa (mín. 5 caracteres): ");
                        String titulo = scanner.nextLine();
                        System.out.print("Prioridade (1 = Alta, 2 = Média, 3 = Baixa): ");
                        int prioridade = Integer.parseInt(scanner.nextLine());

                        Tarefa criada = cadastrarTarefa(titulo, prioridade);
                        System.out.println("Tarefa cadastrada com sucesso! Código: " + criada.getCodigo());
                        break;

                    case 2:
                        List<Tarefa> lista = listarTarefas();
                        System.out.println("\n=== LISTA DE TAREFAS ===");
                        if (lista.isEmpty()) {
                            System.out.println("Nenhuma tarefa cadastrada.");
                        } else {
                            for (Tarefa t : lista) {
                                System.out.println(t);
                            }
                        }
                        System.out.println("========================\n");
                        break;

                    case 3:
                        System.out.print("Código da tarefa para concluir: ");
                        int codConcluir = Integer.parseInt(scanner.nextLine());

                        Tarefa concluida = concluirTarefa(codConcluir);
                        System.out.println("Tarefa \"" + concluida.getTitulo() + "\" marcada como concluída!");
                        break;

                    case 4:
                        System.out.print("Código da tarefa: ");
                        int codPrioridade = Integer.parseInt(scanner.nextLine());
                        System.out.print("Nova prioridade (1 a 3): ");
                        int novaPrioridade = Integer.parseInt(scanner.nextLine());

                        Tarefa atualizada = alterarPrioridade(codPrioridade, novaPrioridade);
                        System.out.println("Prioridade da tarefa \"" + atualizada.getTitulo() + "\" atualizada!");
                        break;

                    case 0:
                        System.out.println("Encerrando o gerenciador...");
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
