import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.*;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

public class InstaServer {

    private static final List<String> postsJson = new ArrayList<>();

    public static void main(String[] args) throws IOException {
        // Posts iniciais no servidor
        postsJson.add("{\"usuario\":\"mari.viagens\",\"avatar\":\"https://pravatar.cc\",\"imagem\":\"https://unsplash.com\",\"legenda\":\"Fim de tarde perfeito para recarregar as energias! 🌊☀️\",\"curtidas\":142,\"curtido\":false,\"salvo\":false,\"comentarios\":[{\"usuario\":\"ana.clara\",\"texto\":\"Que lugar incrível!\"}]}");
        postsJson.add("{\"usuario\":\"cafe.codigo\",\"avatar\":\"https://pravatar.cc\",\"imagem\":\"https://unsplash.com\",\"legenda\":\"Projeto Full-Stack rodando com Java, HTML, CSS e JS! 💻☕\",\"curtidas\":89,\"curtido\":true,\"salvo\":true,\"comentarios\":[{\"usuario\":\"lucas_dev\",\"texto\":\"Setup limpo demais!\"}]}");

        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);

        // API REST para listar e salvar posts
        server.createContext("/api/posts", new PostsApiHandler());

        // Servidor de arquivos estáticos (HTML, CSS, JS)
        server.createContext("/", new StaticHandler());

        server.setExecutor(null);
        server.start();
        System.out.println("====================================================");
        System.out.println("InstaClone rodando em: http://localhost:8080");
        System.out.println("====================================================");
    }

    static class PostsApiHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String metodo = exchange.getRequestMethod();

            if ("GET".equalsIgnoreCase(metodo)) {
                String resposta = "[" + String.join(",", postsJson) + "]";
                byte[] bytes = resposta.getBytes(StandardCharsets.UTF_8);
                exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
                exchange.sendResponseHeaders(200, bytes.length);
                try (OutputStream os = exchange.getResponseBody()) {
                    os.write(bytes);
                }
            } else if ("POST".equalsIgnoreCase(metodo)) {
                String novoPostJson = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
                postsJson.add(0, novoPostJson); // Adiciona no topo do feed
                exchange.sendResponseHeaders(201, -1);
            }
        }
    }

    static class StaticHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String path = exchange.getRequestURI().getPath();
            if (path.equals("/")) path = "/index.html";

            Path arquivo = Paths.get("public" + path);
            if (Files.exists(arquivo) && !Files.isDirectory(arquivo)) {
                String contentType = "text/plain";
                if (path.endsWith(".html")) contentType = "text/html; charset=UTF-8";
                else if (path.endsWith(".css")) contentType = "text/css; charset=UTF-8";
                else if (path.endsWith(".js")) contentType = "application/javascript; charset=UTF-8";

                byte[] bytes = Files.readAllBytes(arquivo);
                exchange.getResponseHeaders().set("Content-Type", contentType);
                exchange.sendResponseHeaders(200, bytes.length);
                try (OutputStream os = exchange.getResponseBody()) {
                    os.write(bytes);
                }
            } else {
                String msg = "404 - Arquivo não encontrado";
                exchange.sendResponseHeaders(404, msg.length());
                try (OutputStream os = exchange.getResponseBody()) {
                    os.write(msg.getBytes());
                }
            }
        }
    }
}
