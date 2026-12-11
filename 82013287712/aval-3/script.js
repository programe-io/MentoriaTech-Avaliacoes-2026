import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Acaiteria {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        List<String> itensNota = new ArrayList<>();
        double totalPedido = 0.0;

        System.out.println("=== BEM-VINDO À AÇAITERIA ===");
        System.out.print("Nome do cliente: ");
        String cliente = scanner.nextLine();

        // 1. Escolha do tamanho
        System.out.println("\\nEscolha o tamanho do copo:");
        System.out.println("1 - Copo 300ml (R\$ 12,00)");
        System.out.println("2 - Copo 500ml (R\$ 16,00)");
        System.out.println("3 - Copo 700ml (R\$ 20,00)");
        System.out.print("Opção: ");
        int opcaoTamanho = scanner.nextInt();

        switch (opcaoTamanho) {
            case 1:
                itensNota.add("Açaí 300ml ............... R\$ 12,00");
                totalPedido += 12.00;
                break;
            case 2:
                itensNota.add("Açaí 500ml ............... R\$ 16,00");
                totalPedido += 16.00;
                break;
            case 3:
                itensNota.add("Açaí 700ml ............... R\$ 20,00");
                totalPedido += 20.00;
                break;
            default:
                System.out.println("Opção inválida! Definido padrão: 300ml.");
                itensNota.add("Açaí 300ml ............... R\$ 12,00");
                totalPedido += 12.00;
        \}

        // 2. Escolha dos adicionais
        int opcaoAdicional = -1;
        while (opcaoAdicional != 0) {
            System.out.println("\\nEscolha os adicionais (Digite 0 para finalizar):");
            System.out.println("1 - Leite Ninho (R\$ 3,00)");
            System.out.println("2 - Leite Condensado (R\$ 2,50)");
            System.out.println("3 - Paçoca (R\$ 2,00)");
            System.out.println("4 - Banana (R\$ 2,00)");
            System.out.println("5 - Morango (R\$ 4,00)");
            System.out.println("6 - Nutella (R\$ 6,00)");
            System.out.println("0 - Finalizar e gerar nota");
            System.out.print("Opção: ");
            opcaoAdicional = scanner.nextInt();

            switch (opcaoAdicional) {
                case 1:
                    itensNota.add("  + Leite Ninho .......... R\$  3,00");
                    totalPedido += 3.00;
                    System.out.println("-> Leite Ninho adicionado!");
                    break;
                case 2:
                    itensNota.add("  + Leite Condensado ..... R\$  2,50");
                    totalPedido += 2.50;
                    System.out.println("-> Leite Condensado adicionado!");
                    break;
                case 3:
                    itensNota.add("  + Paçoca ............... R\$  2,00");
                    totalPedido += 2.00;
                    System.out.println("-> Paçoca adicionada!");
                    break;
                case 4:
                    itensNota.add("  + Banana ............... R\$  2,00");
                    totalPedido += 2.00;
                    System.out.println("-> Banana adicionada!");
                    break;
                case 5:
                    itensNota.add("  + Morango .............. R\$  4,00");
                    totalPedido += 4.00;
                    System.out.println("-> Morango adicionado!");
                    break;
                case 6:
                    itensNota.add("  + Nutella .............. R\$  6,00");
                    totalPedido += 6.00;
                    System.out.println("-> Nutella adicionada!");
                    break;
                case 0:
                    System.out.println("\\nGerando nota do pedido...");
                    break;
                default:
                    System.out.println("Opção inválida! Tente novamente.");
            \}
        \}

        // 3. Forma de pagamento
        System.out.println("\\nForma de pagamento:");
        System.out.println("1 - Pix");
        System.out.println("2 - Cartão de Crédito/Débito");
        System.out.println("3 - Dinheiro");
        System.out.print("Opção: ");
        int opcaoPagamento = scanner.nextInt();
        String formaPagamento = switch (opcaoPagamento) {
            case 1 -> "Pix";
            case 2 -> "Cartão";
            case 3 -> "Dinheiro";
            default -> "Não informado";
        \};

        // 4. Impressão da Nota / Recibo
        LocalDateTime agora = LocalDateTime.now();
        DateTimeFormatter formatoData = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss");

        System.out.println("\\n=========================================");
        System.out.println("           AÇAITERIA DO SABOR            ");
        System.out.println("       CUPOM NÃO FISCAL - PEDIDO         ");
        System.out.println("=========================================");
        System.out.println("Data: " + agora.format(formatoData));
        System.out.println("Cliente: " + cliente);
        System.out.println("-----------------------------------------");
        System.out.println("ITENS DO PEDIDO:");
        for (String item : itensNota) {
            System.out.println(item);
        \}
        System.out.println("-----------------------------------------");
        System.out.printf("TOTAL A PAGAR:             R\$ %6.2f\\n", totalPedido);
        System.out.println("Forma de Pagamento: " + formaPagamento);
        System.out.println("=========================================");
        System.out.println("      OBRIGADO PELA PREFERÊNCIA!         ");
        System.out.println("=========================================");

        scanner.close();
    \}
\}$0