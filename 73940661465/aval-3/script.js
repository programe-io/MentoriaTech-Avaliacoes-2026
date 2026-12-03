
import java.util.ArrayList;
import java.util.Scanner;

public class CalculadoraIMC {

    static Scanner entrada = new Scanner(System.in);
    static ArrayList<Pessoa> pessoas = new ArrayList<>();

    // Classe Pessoa
    static class Pessoa {
        String nome;
        int idade;
        double altura;
        double peso;

        Pessoa(String nome, int idade, double altura, double peso) {
            this.nome = nome;
            this.idade = idade;
            this.altura = altura;
            this.peso = peso;
        }

        // Calcular IMC
        double calcularIMC() {
            return peso / (altura * altura);
        }

        // Classificar resultado
        String classificarIMC() {
            double imc = calcularIMC();

            if (imc < 18.5) {
                return "Abaixo do peso";
            } else if (imc < 25) {
                return "Peso normal";
            } else if (imc < 30) {
                return "Sobrepeso";
            } else {
                return "Obesidade";
            }
        }
    }

    // Cadastrar pessoa
    static void cadastrarPessoa() {

        System.out.println("\n=== CADASTRO DE PESSOA ===");

        String nome;

        do {
            System.out.print("Nome: ");
            nome = entrada.nextLine().trim();

            if (nome.isEmpty()) {
                System.out.println("Erro: digite um nome válido!");
            }

        } while (nome.isEmpty());

        int idade = lerInteiro("Idade: ", 1, 120);

        double altura = lerDecimal("Altura (m): ", 0.5, 2.5);

        double peso = lerDecimal("Peso (kg): ", 2, 500);

        Pessoa novaPessoa = new Pessoa(nome, idade, altura, peso);

        pessoas.add(novaPessoa);

        System.out.println("\nCadastro realizado com sucesso!");
    }

    // Ler números inteiros
    static int lerInteiro(String mensagem, int minimo, int maximo) {

        while (true) {
            try {
                System.out.print(mensagem);

                int valor = Integer.parseInt(entrada.nextLine().trim());

                if (valor >= minimo && valor <= maximo) {
                    return valor;
                }

                System.out.println("Digite um valor entre "
                        + minimo + " e " + maximo + ".");

            } catch (NumberFormatException erro) {
                System.out.println("Digite apenas números inteiros!");
            }
        }
    }

    // Ler números decimais
    static double lerDecimal(String mensagem, double minimo, double maximo) {

        while (true) {
            try {
                System.out.print(mensagem);

                String texto = entrada.nextLine().trim().replace(",", ".");

                double valor = Double.parseDouble(texto);

                if (Double.isFinite(valor) && valor >= minimo && valor <= maximo) {
                    return valor;
                }

                System.out.println("Digite um valor entre "
                        + minimo + " e " + maximo + ".");

            } catch (NumberFormatException erro) {
                System.out.println("Digite um número válido!");
            }
        }
    }

    // Listar pessoas
    static void listarPessoas() {

        System.out.println("\n=== PESSOAS CADASTRADAS ===");

        if (pessoas.isEmpty()) {
            System.out.println("Nenhuma pessoa cadastrada.");
            return;
        }

        for (int i = 0; i < pessoas.size(); i++) {

            Pessoa pessoa = pessoas.get(i);

            System.out.println("\nCadastro " + (i + 1));
            System.out.println("Nome: " + pessoa.nome);
            System.out.println("Idade: " + pessoa.idade + " anos");

            System.out.printf("Altura: %.2f m%n", pessoa.altura);
            System.out.printf("Peso: %.1f kg%n", pessoa.peso);
            System.out.printf("IMC: %.2f%n", pessoa.calcularIMC());

            System.out.println("Classificação: "
                    + pessoa.classificarIMC());
        }
    }

    // Excluir pessoa
    static void excluirPessoa() {

        if (pessoas.isEmpty()) {
            System.out.println("\nNão existem pessoas cadastradas.");
            return;
        }

        listarPessoas();

        int numero = lerInteiro(
                "\nDigite o número do cadastro para excluir: ",
                1,
                pessoas.size()
        );

        pessoas.remove(numero - 1);

        System.out.println("\nCadastro excluído com sucesso!");
    }

    // Menu principal
    public static void main(String[] args) {

        int opcao;

        do {

            System.out.println("\n================================");
            System.out.println("       CALCULADORA DE IMC");
            System.out.println("================================");
            System.out.println("1 - Cadastrar pessoa");
            System.out.println("2 - Listar pessoas");
            System.out.println("3 - Excluir cadastro");
            System.out.println("0 - Sair");
            System.out.println("================================");

            opcao = lerInteiro("Escolha uma opção: ", 0, 3);

            switch (opcao) {

                case 1:
                    cadastrarPessoa();
                    break;

                case 2:
                    listarPessoas();
                    break;

                case 3:
                    excluirPessoa();
                    break;

                case 0:
                    System.out.println("\nPrograma encerrado!");
                    break;

                default:
                    System.out.println("Opção inválida!");
            }

        } while (opcao != 0);

        entrada.close();
    }
}
