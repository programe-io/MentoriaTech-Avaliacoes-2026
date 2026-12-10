import java.util.Locale;
import java.util.Scanner;

public class ControleIMC {

    public static String classificarIMC(double imc) {
        if (imc < 18.5) {
            return "Abaixo do peso";
        } else if (imc < 25.0) {
            return "Peso normal";
        } else if (imc < 30.0) {
            return "Sobrepeso";
        } else if (imc < 35.0) {
            return "Obesidade grau I";
        } else if (imc < 40.0) {
            return "Obesidade grau II";
        } else {
            return "Obesidade grau III";
        }
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        scanner.useLocale(Locale.US);

        System.out.print("Digite o nome do paciente: ");
        String nome = scanner.nextLine().trim();

        System.out.print("Digite o peso em kg (ex: 70.5): ");
        double peso = scanner.nextDouble();

        System.out.print("Digite a altura em metros (ex: 1.75): ");
        double altura = scanner.nextDouble();

        if (peso <= 0 || altura <= 0) {
            System.out.println("Erro: peso e altura devem ser maiores que zero.");
            scanner.close();
            return;
        }

        double imc = peso / (altura * altura);
        String classificacao = classificarIMC(imc);

        System.out.println("\n--- Informações do Paciente ---");
        System.out.println("Nome: " + nome);
        System.out.