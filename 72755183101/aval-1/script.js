
import java.util.Scanner;

public class ControleIMC {

    public static void main(String[] args) {

            Scanner entrada = new Scanner(System.in);

                    String nome;
                            double peso, altura, imc;

                                    System.out.println("=== CONTROLE DE IMC ===");

                                            System.out.print("Nome do paciente: ");
                                                    nome = entrada.nextLine();

                                                            System.out.print("Peso (kg): ");
                                                                    peso = entrada.nextDouble();

                                                                            System.out.print("Altura (m): ");
                                                                                    altura = entrada.nextDouble();

                                                                                            if (peso <= 0 || altura <= 0) {
                                                                                                        System.out.println("Peso ou altura inválidos!");
                                                                                                                } else {

                                                                                                                            imc = peso / (altura * altura);

                                                                                                                                        System.out.println("\n=== RESULTADO ===");
                                                                                                                                                    System.out.println("Paciente: " + nome);
                                                                                                                                                                System.out.printf("IMC: %.2f%n", imc);

                                                                                                                                                                            System.out.println("Cálculo realizado com sucesso!");
                                                                                                                                                                                    }

                                                                                                                                                                                            entrada.close();
                                                                                                                                                                                                }
                                                                                                                                                                                                }
                                                                                                                                                                                                