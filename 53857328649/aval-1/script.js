import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Scanner;

public class MiniFeedApp {

    static class Comentario {
        private final String autor;
        private final String texto;
        private final String criadoEm;

        public Comentario(String autor, String texto, String criadoEm) {
            this.autor = autor;
            this.texto = texto;
            this.criadoEm = criadoEm;
        }

        @Override
        public String toString() {
            return String.format("  - [%s] %s: %s", criadoEm, autor, texto);
        }
    }

    static class Postagem {
        private final int id;
        private final String autor;
        private final String texto;
        private final String imagemUrl;
        private final List<String> itensLista;
        private final String criadoEm;
        private int curtidas;
        private boolean curtidoPeloUsuario;
        private final List<Comentario> comentarios;

        public Postagem(int id, String autor, String texto, String imagemUrl, List<String> itensLista, String criadoEm) {
            this.id = id;
            this.autor = autor;
            this.texto = texto;
            this.imagemUrl = imagemUrl;
            this.itensLista = itensLista != null ? new ArrayList<>(itensLista) : new ArrayList<>();
            this.criadoEm = criadoEm;
            this.curtidas = 0;
            this.curtidoPeloUsuario = false;
            this.comentarios = new ArrayList<>();
        }

        public int getId() {
            return id;
        }

        public void alternarCurtida() {
            if (curtidoPeloUsuario) {
                curtidoPeloUsuario = false;
                curtidas = Math.max(0, curtidas - 1);
            } else {
                curtidoPeloUsuario = true;
                curtidas++;
            }
        }

        public void adicionarComentario(String autorComentario, String textoComentario, String dataHora) {
            comentarios.add(new Comentario(autorComentario, textoComentario, dataHora));
        }

        public void exibirResumo() {
            String marcaCurtida = curtidoPeloUsuario ? "[CURTIDO]" : "[ ]";
            System.out.println("--------------------------------------------------");
            System.out.printf("Post #%d | %s (%s)%n", id, autor, criadoEm);
            System.out.println(texto);

            if (imagemUrl != null && !imagemUrl.isBlank()) {
                System.out.println("[Imagem]: " + imagemUrl);
            }

            if (!itensLista.isEmpty()) {
                for (String item : itensLista) {
                    System.out.println("  • " + item);
                }
            }

            System.out.printf("%s Curtidas: %d | Comentários: %d%n", marcaCurtida, curtidas, comentarios.size());
            for (Comentario c : comentarios) {
                System.out.println(c);
            }
        }
    }

    static class FeedService {
        private final List<Postagem> postagens = new ArrayList<>();
        private int proximoId = 1;
        private static final DateTimeFormatter FORMATO_DATA = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

        public String agoraFormatado() {
            return LocalDateTime.now().format(FORMATO_DATA);
        }

        public Postagem criarPostagem(String autor, String texto, String imagemUrl, List<String> itensLista) {
            Postagem nova = new Postagem(proximoId++, autor, texto, imagemUrl, itensLista, agoraFormatado());
            postagens.add(0, nova);
            return nova;
        }

        public Optional<Postagem> buscarPorId(int id) {
            return postagens.stream().filter(p -> p.getId() == id).findFirst();
        }

        public List<Postagem> listarPostagens() {
            return postagens;
        }
    }

    public static void main(String[] args) {
        FeedService feed = new FeedService();

        // Postagens iniciais equivalentes ao exemplo do Mini Feed
        feed.criarPostagem(
                "Nicolly",
                "Hoje assisti um filme muito bom! Alguém já assistiu esse filme? Comentem aqui!",
                "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
                List.of()
        );

        feed.criarPostagem(
                "Nicolly",
                "Meus hobbies:",
                "",
                List.of("Ouvir música", "Assistir séries", "Estudar programação")
        );

        try (Scanner scanner = new Scanner(System.in)) {
            boolean executando = true;

            while (executando) {
                System.out.println("\n=== MINI FEED - NICOLLY (JAVA) ===");
                System.out.println("1 - Ver feed completo");
                System.out.println("2 - Criar nova postagem");
                System.out.println("3 - Curtir / Descurtir postagem");
                System.out.println("4 - Comentar em postagem");
                System.out.println("0 - Sair");
                System.out.print("Escolha uma opção: ");

                String entrada = scanner.nextLine().trim();

                switch (entrada) {
                    case "1" -> {
                        if (feed.listarPostagens().isEmpty()) {
                            System.out.println("Nenhuma postagem no feed ainda.");
                        } else {
                            for (Postagem p : feed.listarPostagens()) {
                                p.exibirResumo();
                            }
                        }
                    }
                    case "2" -> {
                        System.out.print("Digite o conteúdo da nova postagem: ");
                        String texto = scanner.nextLine().trim();
                        if (texto.isEmpty()) {
                            System.out.println("A postagem não pode ficar vazia.");
                        } else {
                            Postagem criada = feed.criarPostagem("Nicolly", texto, "", List.of());
                            System.out.println("Postagem publicada com sucesso! ID #" + criada.getId());
                        }
                    }
                    case "3" -> {
                        System.out.print("Informe o ID da postagem para curtir/descurtir: ");
                        int id = lerInteiro(scanner);
                        Optional<Postagem> alvo = feed.buscarPorId(id);
                        if (alvo.isPresent()) {
                            alvo.get().alternarCurtida();
                            System.out.println("Curtida atualizada no Post #" + id + ".");
                        } else {
                            System.out.println("Postagem não encontrada.");
                        }
                    }
                    case "4" -> {
                        System.out.print("Informe o ID da postagem para comentar: ");
                        int id = lerInteiro(scanner);
                        Optional<Postagem> alvo = feed.buscarPorId(id);
                        if (alvo.isPresent()) {
                            System.out.print("Seu nome: ");
                            String nome = scanner.nextLine().trim();
                            if (nome.isEmpty()) nome = "Visitante";

                            System.out.print("Digite seu comentário: ");
                            String comentario = scanner.nextLine().trim();
                            if (!comentario.isEmpty()) {
                                alvo.get().adicionarComentario(nome, comentario, feed.agoraFormatado());
                                System.out.println("Comentário adicionado!");
                            } else {
                                System.out.println("Comentário vazio ignorado.");
                            }
                        } else {
                            System.out.println("Postagem não encontrada.");
                        }
                    }
                    case "0" -> {
                        executando = false;
                        System.out.println("Encerrando o Mini Feed...");
                    }
                    default -> System.out.println("Opção inválida. Tente novamente.");
                }
            }
        }
    }

    private static int lerInteiro(Scanner scanner) {
        try {
            return Integer.parseInt(scanner.nextLine().trim());
        } catch (NumberFormatException e) {
            return -1;
        }
    }
}