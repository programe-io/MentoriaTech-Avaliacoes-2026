import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.*;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;

public class BlogServer {

    // Lista em memória para armazenar os posts
    private static final List<Map<String, String>> posts = new ArrayList<>();

    public static void main(String[] args) throws IOException {
        // Posts iniciais de exemplo
        adicionarPost("Por que decidi criar meu próprio espaço na web", "Reflexões",
                "Ter um blog pessoal é como construir uma pequena casa na internet onde você define as regras, longe dos algoritmos.");
        adicionarPost("3 livros que mudaram minha forma de trabalhar", "Leitura",
                "Trabalho Focado, Hábitos Atômicos e Essencialismo são leituras essenciais para criar rotinas mais leves.");

        // Inicia o servidor na porta 8080
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);

        // Rota da API (GET para listar posts, POST para criar novo post)
        server.createContext("/api/posts", new PostsHandler());

        // Rota para servir os arquivos HTML, CSS e JS da pasta "public"
        server.createContext("/", new StaticFileHandler());

        server.setExecutor(null);
        server.start();
        System.out.println("Servidor rodando! Acesse: http://localhost:8080");
    }

    private static void adicionarPost(String titulo, String categoria, String conteudo) {
        Map<String, String> post = new HashMap<>();
        String dataAtual = LocalDate.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy"));
        post.put("titulo", titulo);
        post.put("categoria", categoria);
        post.put("conteudo", conteudo);
        post.put("data", dataAtual);
        posts.add(0, post); // Adiciona no topo da lista
    }

    // Handler da API de Postagens
    static class PostsHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String metodo = exchange.getRequestMethod();

            if ("GET".equalsIgnoreCase(metodo)) {
                // Converte a lista de posts para JSON manualmente
                StringBuilder json = new StringBuilder("[");
                for (int i = 0; i < posts.size(); i++) {
                    Map<String, String> p = posts.get(i);
                    json.append(String.format(
                        "{\"titulo\":\"%s\",\"categoria\":\"%s\",\"conteudo\":\"%s\",\"data\":\"%s\"}",
                        escaparJson(p.get("titulo")),
                        escaparJson(p.get("categoria")),
                        escaparJson(p.get("conteudo")),
                        escaparJson(p.get("data"))
                    ));
                    if (i < posts.size() - 1) json.append(",");
                }
                json.append("]");

                byte[] resposta = json.toString().getBytes(StandardCharsets.UTF_8);
                exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
                exchange.sendResponseHeaders(200, resposta.length);
                try (OutputStream os = exchange.getResponseBody()) {
                    os.write(resposta);
                }

            } else if ("POST".equalsIgnoreCase(metodo)) {
                // Lê os dados enviados pelo formulário
                InputStream is = exchange.getRequestBody();
                String corpo = new String(is.readAllBytes(), StandardCharsets.UTF_8);
                Map<String, String> dados = parseForm(corpo);

                adicionarPost(
                    dados.getOrDefault("titulo", "Sem título"),
                    dados.getOrDefault("categoria", "Geral"),
                    dados.getOrDefault("conteudo", "")
                );

                exchange.sendResponseHeaders(201, -1); // Criado com sucesso
            }
        }

        private String escaparJson(String texto) {
            return texto.replace("\\", "\\\\")
                        .replace("\"", "\\\"")
                        .replace("\n", "\\n")
                        .replace("\r", "");
        }

        private Map<String, String> parseForm(String corpo) {
            Map<String, String> map = new HashMap<>();
            for (String par : corpo.split("&")) {
                String[] kv = par.split("=", 2);
                if (kv.length == 2) {
                    String chave = URLDecoder.decode(kv[0], StandardCharsets.UTF_8);
                    String valor = URLDecoder.decode(kv[1], StandardCharsets.UTF_8);
                    map.put(chave, valor);
                }
            }
            return map;
        }
    }

    // Handler para entregar HTML, CSS e JS
    static class StaticFileHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String caminho = exchange.getRequestURI().getPath();
            if (caminho.equals("/")) caminho = "/index.html";

            Path arquivo = Paths.get("public" + caminho);
            if (Files.exists(arquivo) && !Files.isDirectory(arquivo)) {
                String tipo = "text/plain";
                if (caminho.endsWith(".html")) tipo = "text/html; charset=UTF-8";
                else if (caminho.endsWith(".css")) tipo = "text/css; charset=UTF-8";
                else if (caminho.endsWith(".js")) tipo = "application/javascript; charset=UTF-8";

                byte[] bytes = Files.readAllBytes(arquivo);
                exchange.getResponseHeaders().set("Content-Type", tipo);
                exchange.sendResponseHeaders(200, bytes.length);
                try (OutputStream os = exchange.getResponseBody()) {
                    os.write(bytes);
                }
            } else {
                String erro = "404 - Arquivo não encontrado";
                exchange.sendResponseHeaders(404, erro.length());
                try (OutputStream os = exchange.getResponseBody()) {
                    os.write(erro.getBytes());
                }
            }
        }
    }
}
