import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

public class MeuBlogServer {

    // Modelo para representar cada Post do Blog
    static class Post {
        String titulo;
        String data;
        String resumo;
        String categoria;

        public Post(String titulo, String data, String resumo, String categoria) {
            this.titulo = titulo;
            this.data = data;
            this.resumo = resumo;
            this.categoria = categoria;
        }
    }

    public static void main(String[] args) throws IOException {
        // Criação do servidor na porta 8080
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
        
        // Define a rota principal "/"
        server.createContext("/", new BlogHandler());
        server.setExecutor(null);
        server.start();

        System.out.println("Servidor 'Meu Blog' iniciado com sucesso!");
        System.out.println("Aceda no navegador: http://localhost:8080");
    }

    static class BlogHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            // 1. Conteúdo inicial do blog (Posts)
            List<Post> posts = new ArrayList<>();
            posts.add(new Post(
                "Primeiro Post: Iniciando o Projeto Meu Blog",
                "3 de Dezembro de 2026",
                "Aprender desenvolvimento envolve compreender a estrutura das páginas e aplicar conceitos práticos para consolidar o conhecimento.",
                "Projetos Práticos"
            ));
            posts.add(new Post(
                "Planejando a Estrutura do Site",
                "1 de Dezembro de 2026",
                "Dividir a interface em cabeçalho, área de conteúdo, barra lateral e rodapé facilita a organização do código e a navegação.",
                "Arquitetura Web"
            ));

            // 2. Construção do HTML + CSS integrado
            String html = gerarPaginaHtml(posts);
            byte[] respostaBytes = html.getBytes(StandardCharsets.UTF_8);

            // 3. Envio da resposta HTTP ao navegador
            exchange.getResponseHeaders().set("Content-Type", "text/html; charset=UTF-8");
            exchange.sendResponseHeaders(200, respostaBytes.length);
            
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(respostaBytes);
            }
        }

        private String gerarPaginaHtml(List<Post> posts) {
            StringBuilder postsHtml = new StringBuilder();

            for (Post post : posts) {
                postsHtml.append("<article class='post'>")
                         .append("<h2>").append(post.titulo).append("</h2>")
                         .append("<p class='data'>Publicado em ").append(post.data)
                         .append(" | Categoria: <strong>").append(post.categoria).append("</strong></p>")
                         .append("<p>").append(post.resumo).append("</p>")
                         .append("<a href='#'>Ler mais...</a>")
                         .append("</article>");
            }

            return """
                <!DOCTYPE html>
                <html lang="pt">
                <head>
                    <meta charset="UTF-8">
                    <title>Meu Blog - Java Web</title>
                    <style>
                        * { margin: 0; padding: 0; box-sizing: border-box; }
                        body { font-family: Arial, sans-serif; line-height: 1.6; background-color: #f4f4f9; color: #333; }
                        header { background-color: #2c3e50; color: #fff; padding: 2rem 1rem; text-align: center; }
                        header nav ul { list-style: none; display: flex; justify-content: center; gap: 1.5rem; margin-top: 1rem; }
                        header nav a { color: #fff; text-decoration: none; font-weight: bold; }
                        .container { display: flex; max-width: 1100px; margin: 2rem auto; padding: 0 1rem; gap: 2rem; }
                        main { flex: 3; }
                        .post { background: #fff; padding: 1.5rem; margin-bottom: 1.5rem; border-radius: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                        .post h2 { color: #2c3e50; margin-bottom: 0.3rem; }
                        .post .data { font-size: 0.85rem; color: #777; margin-bottom: 1rem; }
                        .post a { color: #2980b9; text-decoration: none; font-weight: bold; display: inline-block; margin-top: 0.5rem; }
                        aside { flex: 1; }
                        .widget { background: #fff; padding: 1.5rem; margin-bottom: 1.5rem; border-radius: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                        .widget h3 { margin-bottom: 0.8rem; color: #2c3e50; border-bottom: 2px solid #f4f4f9; padding-bottom: 0.3rem; }
                        .widget ul { list-style: none; }
                        .widget ul li { margin-bottom: 0.5rem; }
                        footer { background-color: #2c3e50; color: #fff; text-align: center; padding: 1rem; margin-top: 2rem; }
                    </style>
                </head>
                <body>
                    <header>
                        <h1>Meu Blog</h1>
                        <p>Projeto prático desenvolvido em Java</p>
                        <nav>
                            <ul>
                                <li><a href="#">Início</a></li>
                                <li><a href="#">Artigos</a></li>
                                <li><a href="#">Sobre</a></li>
                            </ul>
                        </nav>
                    </header>

                    <div class="container">
                        <main>
                            %s
                        </main>

                        <aside>
                            <section class="widget">
                                <h3>Sobre o Projeto</h3>
                                <p>Aplicação prática dos conceitos de estruturação de sites utilizando Java.</p>
                            </section>
                            <section class="widget">
                                <h3>Categorias</h3>
                                <ul>
                                    <li>Projetos Práticos</li>
                                    <li>Arquitetura Web</li>
                                    <li>Java</li>
                                </ul>
                            </section>
                        </aside>
                    </div>

                    <footer>
                        <p>&copy; 2026 Meu Blog. Desenvolvido em Java.</p>
                    </footer>
                </body>
                </html>
                """.formatted(postsHtml.toString());
        }
    }
}