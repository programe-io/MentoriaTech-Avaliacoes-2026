import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

public class MiniFeedApp {
    private final List<Postagem> postagens = new ArrayList<>();

    public void adicionarPostagem(Postagem postagem) {
        postagens.add(0, postagem); // Nova postagem aparece no topo do feed
    }

    public List<Postagem> getPostagens() {
        return postagens;
    }

    public String gerarHtml(String usuarioLogado) {
        String inicialUsuario = (usuarioLogado != null && !usuarioLogado.isBlank())
                ? usuarioLogado.trim().substring(0, 1).toUpperCase()
                : "U";

        StringBuilder postsHtml = new StringBuilder();
        for (Postagem p : postagens) {
            postsHtml.append("""
                    <article class="post">
                      <div class="post-header">
                        <div class="avatar">%s</div>
                        <div>
                          <strong>%s</strong>
                          <span>%s</span>
                        </div>
                      </div>
                      <div class="post-text">
                        <p>%s</p>
                      </div>
                      <img src="%s" alt="%s">
                      <div class="post-actions">
                        <button type="button">Curtir (%d)</button>
                        <button type="button">Comentar (%d)</button>
                      </div>
                    </article>
                    """.formatted(
                    escaparHtml(p.getInicial()),
                    escaparHtml(p.getAutor()),
                    escaparHtml(p.getTempo()),
                    escaparHtml(p.getTexto()),
                    escaparHtml(p.getImagemUrl()),
                    escaparHtml(p.getImagemAlt()),
                    p.getCurtidas(),
                    p.getComentarios().size()
            ));
        }

        return """
                <!DOCTYPE html>
                <html lang="pt-BR">
                <head>
                  <meta charset="UTF-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                  <title>Mini Feed</title>
                  <link rel="stylesheet" href="style.css">
                </head>
                <body>
                  <header>
                    <div class="header-content">
                      <h1>Mini Feed</h1>
                      <nav>
                        <a href="#">Início</a>
                        <a href="#">Perfil</a>
                      </nav>
                    </div>
                  </header>
                  <main>
                    <section class="new-post">
                      <div class="user">
                        <div class="avatar">%s</div>
                        <div>
                          <strong>%s</strong>
                          <span>O que você está pensando?</span>
                        </div>
                      </div>
                      <button type="button">Publicar</button>
                    </section>
                    %s
                  </main>
                  <footer>
                    <p>&copy; 2026 Mini Feed - Todos os direitos reservados.</p>
                  </footer>
                </body>
                </html>
                """.formatted(
                escaparHtml(inicialUsuario),
                escaparHtml(usuarioLogado),
                postsHtml.toString()
        );
    }

    private String escaparHtml(String texto) {
        if (texto == null) return "";
        return texto
                .replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;");
    }

    public static void main(String[] args) throws IOException {
        MiniFeedApp feed = new MiniFeedApp();

        Postagem post1 = new Postagem(
                "Peter Parker",
                "há 10 minutos",
                "Acabei de assistir ao novo filme do Homem-Aranha! Com grandes poderes vêm grandes responsabilidades!",
                "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=800&q=80",
                "Figura de ação do Homem-Aranha em fundo urbano desfocado"
        );
        post1.curtir();
        post1.curtir();
        post1.comentar("As cenas de ação ficaram ótimas!");

        Postagem post2 = new Postagem(
                "Mary Jane",
                "há 45 minutos",
                "Finalizando os estudos de HTML semântico e Flexbox hoje.",
                "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
                "Notebook exibindo código de programação em uma mesa de trabalho"
        );
        post2.curtir();

        feed.adicionarPostagem(post2);
        feed.adicionarPostagem(post1);

        Path saida = Path.of("mini-feed-java.html");
        Files.writeString(saida, feed.gerarHtml("Seu Nome"), StandardCharsets.UTF_8);

        System.out.println("Arquivo gerado com sucesso: " + saida.toAbsolutePath());
        System.out.println("Total de postagens: " + feed.getPostagens().size());
    }
}