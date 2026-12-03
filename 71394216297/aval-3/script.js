
import java.util.ArrayList;
import java.util.Scanner;

class Pessoa {
    int codigo;
    String nome;
    int idade;
    double altura;
    double peso;
    double imc;

    public Pessoa(int codigo, String nome, int idade,
                  double altura, double peso) {

        this.codigo = codigo;
        this.nome = nome;
        this.idade = idade;
        this.altura = altura;
        this.peso = peso;

        calcularIMC();
    }

    public void calcularIMC() {
        imc = peso / (altura * altura);
    }

    public String classificarIMC() {

        if (imc < 18.5) {
            return "Abaixo do peso";
        } else if (imc < 25) {
            return "Peso normal";
        } else if (imc < 30) {
            return "Sobrepeso";
        } else if (imc < 35) {
            return "Obesidade grau I";
        } else if (imc < 40) {
            return "Obesidade grau II";
        } else {
            return "Obesidade grau III";
        }
    }
}

public class CalculadoraIMC {

    static ArrayList<Pessoa> pessoas = new ArrayList<>();
    static Scanner entrada = new Scanner(System.in);
    static int proximoCodigo = 1;

    // Cadastrar pessoa
    public static void cadastrarPessoa() {

        System.out.print("Nome: ");
        String nome = entrada.nextLine();

        if (nome.trim().length() < 2) {
            System.out.println("Nome inválido!");
            return;
        }

        System.out.print("Idade: ");
        int idade = Integer.parseInt(entrada.nextLine());

        System.out.print("Altura (metros): ");
        double altura = Double.parseDouble(
            entrada.nextLine().replace(",", ".")
        );

        System.out.print("Peso (kg): ");
        double peso = Double.parseDouble(
            entrada.nextLine().replace(",", ".")
        );

        if (idade < 1 || idade > 120) {
            System.out.println("Idade inválida!");
            return;
        }

        if (altura < 0.5 || altura > 2.5) {
            System.out.println("Altura inválida!");
            return;
        }

        if (peso < 2 || peso > 500) {
            System.out.println("Peso inválido!");
            return;
        }

        Pessoa pessoa = new Pessoa(
            proximoCodigo++,
            nome,
            idade,
            altura,
            peso
        );

        pessoas.add(pessoa);

        System.out.println("Pessoa cadastrada com sucesso!");
        System.out.printf("IMC: %.2f%n", pessoa.imc);
        System.out.println("Classificação: " +
            pessoa.classificarIMC());
    }

    // Listar pessoas
    public static void listarPessoas() {

        if (pessoas.isEmpty()) {
            System.out.println("Nenhuma pessoa cadastrada.");
            return;
        }

        for (Pessoa pessoa : pessoas) {

            System.out.println("----------------------------");
            System.out.println("Código: " + pessoa.codigo);
            System.out.println("Nome: " + pessoa.nome);
            System.out.println("Idade: " + pessoa.idade);
            System.out.println("Altura: " + pessoa.altura);
            System.out.println("Peso: " + pessoa.peso);

            System.out.printf("IMC: %.2f%n", pessoa.imc);

            System.out.println("Classificação: " +
                pessoa.classificarIMC());
        }
    }

    // Atualizar cadastro
    public static void atualizarPessoa() {

        System.out.print("Digite o código da pessoa: ");
        int codigo = Integer.parseInt(entrada.nextLine());

        for (Pessoa pessoa : pessoas) {

            if (pessoa.codigo == codigo) {

                System.out.print("Novo nome: ");
                String nome = entrada.nextLine();

                System.out.print("Nova idade: ");
                int idade = Integer.parseInt(entrada.nextLine());

                System.out.print("Nova altura: ");
                double altura = Double.parseDouble(
                    entrada.nextLine().replace(",", ".")
                );

                System.out.print("Novo peso: ");
                double peso = Double.parseDouble(
                    entrada.nextLine().replace(",", ".")
                );

                if (nome.trim().length() < 2 ||
                    idade < 1 || idade > 120 ||
                    altura < 0.5 || altura > 2.5 ||
                    peso < 2 || peso > 500) {

                    System.out.println("Dados inválidos!");
                    return;
                }

                pessoa.nome = nome;
                pessoa.idade = idade;
                pessoa.altura = altura;
                pessoa.peso = peso;

                pessoa.calcularIMC();

                System.out.println("Cadastro atualizado!");
                return;
            }
        }

        System.out.println("Pessoa não encontrada.");
    }

    // Excluir pessoa
    public static void excluirPessoa() {

        System.out.print("Digite o código da pessoa: ");
        int codigo = Integer.parseInt(entrada.nextLine());

        for (Pessoa pessoa : pessoas) {

            if (pessoa.codigo == codigo) {

                pessoas.remove(pessoa);

                System.out.println("Pessoa excluída!");
                return;
            }
        }

        System.out.println("Pessoa não encontrada.");
    }

    // Menu principal
    public static void main(String[] args) {

        int opcao = -1;

        do {

            System.out.println("\n===== CALCULADORA DE IMC =====");
            System.out.println("1 - Cadastrar pessoa");
            System.out.println("2 - Listar pessoas");
            System.out.println("3 - Atualizar cadastro");
            System.out.println("4 - Excluir pessoa");
            System.out.println("0 - Sair");

            System.out.print("Escolha uma opção: ");

            try {

                opcao = Integer.parseInt(entrada.nextLine());

                switch (opcao) {

                    case 1:
                        cadastrarPessoa();
                        break;

                    case 2:
                        listarPessoas();
                        break;

                    case 3:
                        atualizarPessoa();
                        break;

                    case 4:
                        excluirPessoa();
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
