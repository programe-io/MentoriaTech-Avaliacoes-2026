
import java.util.ArrayList;
import java.util.Scanner;

class Post {
    String titulo;
    String conteudo;

    Post(String titulo, String conteudo) {
        this.titulo = titulo;
        this.conteudo = conteudo;
    }

    void exibir() {
        System.out.println("\nTítulo: " + titulo);
        System.out.println("Conteúdo: " + conteudo);
    }
}

public class MeuBlog {

    public static void main(String[] args) {

        Scanner entrada = new Scanner(System.in);

        ArrayList<Post> posts = new ArrayList<>();

        int opcao;

        do {
            System.out.println("\n===== MEU BLOG =====");
            System.out.println("1 - Criar publicação");
            System.out.println("2 - Ver publicações");
            System.out.println("3 - Sair");
            System.out.print("Escolha uma opção: ");

            opcao = entrada.nextInt();
            entrada.nextLine();

            switch (opcao) {

                case 1:
                    System.out.print("Digite o título: ");
                    String titulo = entrada.nextLine();

                    System.out.print("Digite o conteúdo: ");
                    String conteudo = entrada.nextLine();

                    posts.add(new Post(titulo, conteudo));

                    System.out.println("Publicação criada com sucesso!");
                    break;

                case 2:
                    System.out.println("\n=== PUBLICAÇÕES ===");

                    if (posts.isEmpty()) {
                        System.out.println("Nenhuma publicação encontrada.");
                    } else {
                        for (Post post : posts) {
                            post.exibir();
                        }
                    }
                    break;

                case 3:
                    System.out.println("Saindo do Meu Blog...");
                    break;

                default:
                    System.out.println("Opção inválida!");
            }

        } while (opcao != 3);

        entrada.close();
    }
}
