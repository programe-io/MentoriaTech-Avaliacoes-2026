
import java.util.ArrayList;
import java.util.Scanner;

public class AgendaEstudantil {

    static Scanner entrada = new Scanner(System.in);
    static ArrayList<Atividade> atividades = new ArrayList<>();

    static class Atividade {
        String titulo;
        String materia;
        String data;
        String descricao;
        boolean concluida;

        Atividade(String titulo, String materia,
                  String data, String descricao) {
            this.titulo = titulo;
            this.materia = materia;
            this.data = data;
            this.descricao = descricao;
            this.concluida = false;
        }
    }

    public static void main(String[] args) {

        int opcao;

        do {
            System.out.println("\n================================");
            System.out.println("     MINHA AGENDA ESTUDANTIL");
            System.out.println("================================");
            System.out.println("1 - Adicionar atividade");
            System.out.println("2 - Listar atividades");
            System.out.println("3 - Concluir atividade");
            System.out.println("4 - Excluir atividade");
            System.out.println("5 - Ver resumo");
            System.out.println("0 - Sair");
            System.out.println("================================");
            System.out.print("Escolha uma opcao: ");

            opcao = entrada.nextInt();
            entrada.nextLine();

            switch (opcao) {

                case 1:
                    adicionarAtividade();
                    break;

                case 2:
                    listarAtividades();
                    break;

                case 3:
                    concluirAtividade();
                    break;

                case 4:
                    excluirAtividade();
                    break;

                case 5:
                    mostrarResumo();
                    break;

                case 0:
                    System.out.println("Agenda encerrada!");
                    break;

                default:
                    System.out.println("Opcao invalida!");
            }

        } while (opcao != 0);

        entrada.close();
    }

    static void adicionarAtividade() {

        System.out.println("\n--- NOVA ATIVIDADE ---");

        System.out.print("Nome da atividade: ");
        String titulo = entrada.nextLine();

        System.out.print("Materia: ");
        String materia = entrada.nextLine();

        System.out.print("Data de entrega: ");
        String data = entrada.nextLine();

        System.out.print("Descricao: ");
        String descricao = entrada.nextLine();

        Atividade nova = new Atividade(
            titulo, materia, data, descricao
        );

        atividades.add(nova);

        System.out.println("\nAtividade cadastrada com sucesso!");
    }

    static void listarAtividades() {

        System.out.println("\n--- MINHAS ATIVIDADES ---");

        if (atividades.isEmpty()) {
            System.out.println("Nenhuma atividade cadastrada.");
            return;
        }

        for (int i = 0; i < atividades.size(); i++) {

            Atividade a = atividades.get(i);

            System.out.println("\nAtividade " + (i + 1));
            System.out.println("Titulo: " + a.titulo);
            System.out.println("Materia: " + a.materia);
            System.out.println("Entrega: " + a.data);
            System.out.println("Descricao: " + a.descricao);

            System.out.println("Status: " +
                (a.concluida ? "Concluida" : "Pendente"));
        }
    }

    static void concluirAtividade() {

        listarAtividades();

        if (atividades.isEmpty()) {
            return;
        }

        System.out.print("\nDigite o numero da atividade: ");
        int numero = entrada.nextInt();
        entrada.nextLine();

        if (numero >= 1 && numero <= atividades.size()) {

            atividades.get(numero - 1).concluida = true;

            System.out.println("Atividade concluida com sucesso!");

        } else {
            System.out.println("Numero invalido!");
        }
    }

    static void excluirAtividade() {

        listarAtividades();

        if (atividades.isEmpty()) {
            return;
        }

        System.out.print("\nDigite o numero da atividade: ");
        int numero = entrada.nextInt();
        entrada.nextLine();

        if (numero >= 1 && numero <= atividades.size()) {

            atividades.remove(numero - 1);

            System.out.println("Atividade excluida!");

        } else {
            System.out.println("Numero invalido!");
        }
    }

    static void mostrarResumo() {

        int concluidas = 0;
        int pendentes = 0;

        for (Atividade a : atividades) {

            if (a.concluida) {
                concluidas++;
            } else {
                pendentes++;
            }
        }

        System.out.println("\n--- RESUMO DA AGENDA ---");

        System.out.println("Total de atividades: " +
            atividades.size());

        System.out.println("Atividades concluidas: " +
            concluidas);

        System.out.println("Atividades pendentes: " +
            pendentes);
    }
}
