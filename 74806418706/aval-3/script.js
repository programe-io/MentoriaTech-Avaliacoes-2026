import java.util.Locale;
import java.util.Scanner;

public class ControleIMC {

    public static void main(String[] args) {
            Scanner scanner = new Scanner(System.in);
                    scanner.useLocale(Locale.US); // Permite usar ponto decimal (ex: 1.75)

                            // 1. Receber o Nome do Paciente
                                    System.out.print("Digite o nome do paciente: ");
                                            String nome = scanner.nextLine().trim();

                                                    // 2. Receber PESO e ALTURA
                                                            System.out.print("Digite o peso (em kg, ex: 70.5): ");
                                                                    double peso = scanner.nextDouble();

                                                                            System.out.print("Digite a altura (em metros, ex: 1.75): ");
                                                                                    double altura = scanner.nextDouble();

                                                                                            // Validação básica dos valores
                                                                                                    if (peso <= 0 || altura <= 0) {
                                                                                                                System.out.println("\nErro: Peso e altura devem ser valores maiores que zero.");
                                                                                                                            scanner.close();
                                                                                                                                        return;
                                                                                                                                                }

                                                                                                                                                        // 3. Calcular o IMC
                                                                                                                                                                double imc = calcularIMC(peso, altura);
                                                                                                                                                                        String classificacao = classificarIMC(imc);

                                                                                                                                                                                // 4. Exibir informações a cerca do IMC do Paciente
                                                                                                                                                                                        System.out.println("\n=== RELATÓRIO DE IMC ===");
                                                                                                                                                                                                System.out.println("Paciente: " + nome);
                                                                                                                                                                                                        System.out.printf(Locale.US, "Peso: %.2f kg%n", peso);
                                                                                                                                                                                                                System.out.printf(Locale.US, "Altura: %.2f m%n", altura);
                                                                                                                                                                                                                        System.out.printf(Locale.US, "IMC: %.2f%n", imc);
                                                                                                                                                                                                                                System.out.println("Classificação: " + classificacao);
                                                                                                                                                                                                                                        System.out.println("=========================");

                                                                                                                                                                                                                                                scanner.close();
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                        public static double calcularIMC(double peso, double altura) {
                                                                                                                                                                                                                                                                return peso / (altura * altura);
                                                                                                                                                                                                                                                                    }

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
                                                                                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                                                                                            