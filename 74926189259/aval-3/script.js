
import java.util.ArrayList;
import java.util.Scanner;

class Paciente {
    String nome;
    int idade;
    String sexo;
    String telefone;
    String profissao;
    String queixa;
    String historicoMedico;
    String historicoFamiliar;
    String alergias;
    String medicamentos;
    String alimentacao;
    String atividadeFisica;
    double peso;
    double altura;

    public Paciente(String nome, int idade, String sexo,
                    String telefone, String profissao,
                    String queixa, String historicoMedico,
                    String historicoFamiliar, String alergias,
                    String medicamentos, String alimentacao,
                    String atividadeFisica, double peso,
                    double altura) {

        this.nome = nome;
        this.idade = idade;
        this.sexo = sexo;
        this.telefone = telefone;
        this.profissao = profissao;
        this.queixa = queixa;
        this.historicoMedico = historicoMedico;
        this.historicoFamiliar = historicoFamiliar;
        this.alergias = alergias;
        this.medicamentos = medicamentos;
        this.alimentacao = alimentacao;
        this.atividadeFisica = atividadeFisica;
        this.peso = peso;
        this.altura = altura;
    }

    public double calcularIMC() {
        return peso / (altura * altura);
    }

    public void exibirFicha() {
        System.out.println("\n========== FICHA DE ANAMNESE ==========");
        System.out.println("Nome: " + nome);
        System.out.println("Idade: " + idade + " anos");
        System.out.println("Sexo: " + sexo);
        System.out.println("Telefone: " + telefone);
        System.out.println("Profissão: " + profissao);

        System.out.println("\n--- HISTÓRICO DE SAÚDE ---");
        System.out.println("Queixa principal: " + queixa);
        System.out.println("Histórico médico: " + historicoMedico);
        System.out.println("Histórico familiar: " + historicoFamiliar);
        System.out.println("Alergias: " + alergias);
        System.out.println("Medicamentos: " + medicamentos);

        System.out.println("\n--- HÁBITOS DE VIDA ---");
        System.out.println("Alimentação: " + alimentacao);
        System.out.println("Atividade física: " + atividadeFisica);

        System.out.println("\n--- AVALIAÇÃO FÍSICA ---");
        System.out.println("Peso: " + peso + " kg");
        System.out.println("Altura: " + altura + " m");
        System.out.printf("IMC: %.2f%n", calcularIMC());

        System.out.println("=======================================");
    }
}

public class FichaAnamnese {

    static Scanner entrada = new Scanner(System.in);
    static ArrayList<Paciente> pacientes = new ArrayList<>();

    public static void cadastrarPaciente() {

        System.out.println("\n===== CADASTRO DE PACIENTE =====");

        System.out.print("Nome completo: ");
        String nome = entrada.nextLine();

        System.out.print("Idade: ");
        int idade = Integer.parseInt(entrada.nextLine());

        System.out.print("Sexo: ");
        String sexo = entrada.nextLine();

        System.out.print("Telefone: ");
        String telefone = entrada.nextLine();

        System.out.print("Profissão: ");
        String profissao = entrada.nextLine();

        System.out.print("Queixa principal: ");
        String queixa = entrada.nextLine();

        System.out.print("Histórico médico: ");
        String historicoMedico = entrada.nextLine();

        System.out.print("Histórico familiar: ");
        String historicoFamiliar = entrada.nextLine();

        System.out.print("Possui alergias? ");
        String alergias = entrada.nextLine();

        System.out.print("Faz uso de medicamentos? ");
        String medicamentos = entrada.nextLine();

        System.out.print("Como é sua alimentação? ");
        String alimentacao = entrada.nextLine();

        System.out.print("Pratica atividade física? ");
        String atividadeFisica = entrada.nextLine();

        System.out.print("Peso (kg): ");
        double peso = Double.parseDouble(
            entrada.nextLine().replace(",", ".")
        );

        System.out.print("Altura (m): ");
        double altura = Double.parseDouble(
            entrada.nextLine().replace(",", ".")
        );

        Paciente paciente = new Paciente(
            nome, idade, sexo, telefone, profissao,
            queixa, historicoMedico, historicoFamiliar,
            alergias, medicamentos, alimentacao,
            atividadeFisica, peso, altura
        );

        pacientes.add(paciente);

        System.out.println("\nPaciente cadastrado com sucesso!");
    }

    public static void listarPacientes() {

        System.out.println("\n===== PACIENTES CADASTRADOS =====");

        if (pacientes.isEmpty()) {
            System.out.println("Nenhum paciente cadastrado.");
            return;
        }

        for (int i = 0; i < pacientes.size(); i++) {
            System.out.println("\nPaciente " + (i + 1));
            pacientes.get(i).exibirFicha();
        }
    }

    public static void consultarPaciente() {

        System.out.print("\nDigite o nome do paciente: ");
        String nome = entrada.nextLine();

        boolean encontrado = false;

        for (Paciente p : pacientes) {
            if (p.nome.equalsIgnoreCase(nome)) {
                p.exibirFicha();
                encontrado = true;
            }
        }

        if (!encontrado) {
            System.out.println("Paciente não encontrado.");
        }
    }

    public static void excluirPaciente() {

        System.out.print("\nDigite o nome do paciente: ");
        String nome = entrada.nextLine();

        boolean removido = pacientes.removeIf(
            p -> p.nome.equalsIgnoreCase(nome)
        );

        if (removido) {
            System.out.println("Paciente excluído com sucesso!");
        } else {
            System.out.println("Paciente não encontrado.");
        }
    }

    public static void main(String[] args) {

        int opcao;

        do {
            System.out.println("\n=================================");
            System.out.println("       FICHA DE ANAMNESE");
            System.out.println("=================================");
            System.out.println("1 - Cadastrar paciente");
            System.out.println("2 - Listar fichas");
            System.out.println("3 - Consultar paciente");
            System.out.println("4 - Excluir paciente");
            System.out.println("0 - Sair");
            System.out.println("=================================");
            System.out.print("Escolha uma opção: ");

            try {
                opcao = Integer.parseInt(entrada.nextLine());

                switch (opcao) {

                    case 1:
                        cadastrarPaciente();
                        break;

                    case 2:
                        listarPacientes();
                        break;

                    case 3:
                        consultarPaciente();
                        break;

                    case 4:
                        excluirPaciente();
                        break;

                    case 0:
                        System.out.println("Sistema encerrado!");
                        break;

                    default:
                        System.out.println("Opção inválida!");
                }

            } catch (NumberFormatException e) {
                System.out.println("Digite um número válido!");
                opcao = -1;
            }

        } while (opcao != 0);

        entrada.close();
    }
}
