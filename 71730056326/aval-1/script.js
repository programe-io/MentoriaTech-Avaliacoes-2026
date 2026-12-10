
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.*;

public class EstoqueServer {

    static List<Produto> produtos = new ArrayList<>();

    static class Produto {
        int codigo;
        String descricao;
        int quantidade;
        double valor;

        Produto(int codigo, String descricao,
                int quantidade, double valor) {
            this.codigo = codigo;
            this.descricao = descricao;
            this.quantidade = quantidade;
            this.valor = valor;
        }
    }

    public static void main(String[] args) throws IOException {

        HttpServer servidor = HttpServer.create(
            new InetSocketAddress(8080), 0
        );

        servidor.createContext("/", EstoqueServer::inicio);
        servidor.createContext("/style.css", EstoqueServer::css);
        servidor.createContext("/cadastrar", EstoqueServer::cadastrar);
        servidor.createContext("/alterar-valor", EstoqueServer::alterarValor);
        servidor.createContext("/alterar-quantidade", EstoqueServer::alterarQuantidade);

        servidor.start();

        System.out.println("Sistema iniciado!");
        System.out.println("Acesse: http://localhost:8080");
    }

    static void inicio(HttpExchange exchange) throws IOException {

        String html = Files.readString(
            Path.of("web", "index.html")
        );

        html = html.replace("{{PRODUTOS}}", montarTabela());

        responder(exchange, html, "text/html; charset=UTF-8");
    }

    static void css(HttpExchange exchange) throws IOException {
        String css = Files.readString(
            Path.of("web", "style.css")
        );

        responder(exchange, css, "text/css; charset=UTF-8");
    }

    static void cadastrar(HttpExchange exchange) throws IOException {

        Map<String, String> dados = lerDados(exchange);

        try {
            int codigo = Integer.parseInt(dados.get("codigo"));
            String descricao = dados.get("descricao");
            int quantidade = Integer.parseInt(dados.get("quantidade"));
            double valor = Double.parseDouble(
                dados.get("valor").replace(",", ".")
            );

            if (descricao.trim().isEmpty() ||
                quantidade < 0 || valor < 0 ||
                buscarProduto(codigo) != null) {
                redirecionar(exchange);
                return;
            }

            produtos.add(new Produto(
                codigo, descricao, quantidade, valor
            ));

        } catch (Exception e) {
            System.out.println("Erro ao cadastrar produto.");
        }

        redirecionar(exchange);
    }

    static void alterarValor(HttpExchange exchange) throws IOException {

        Map<String, String> dados = lerDados(exchange);

        try {
            int codigo = Integer.parseInt(dados.get("codigo"));
            double valor = Double.parseDouble(
                dados.get("valor").replace(",", ".")
            );

            Produto produto = buscarProduto(codigo);

            if (produto != null && valor >= 0) {
                produto.valor = valor;
            }

        } catch (Exception e) {
            System.out.println("Erro ao alterar valor.");
        }

        redirecionar(exchange);
    }

    static void alterarQuantidade(HttpExchange exchange) throws IOException {

        Map<String, String> dados = lerDados(exchange);

        try {
            int codigo = Integer.parseInt(dados.get("codigo"));
            int quantidade = Integer.parseInt(dados.get("quantidade"));

            Produto produto = buscarProduto(codigo);

            if (produto != null && quantidade >= 0) {
                produto.quantidade = quantidade;
            }

        } catch (Exception e) {
            System.out.println("Erro ao alterar quantidade.");
        }

        redirecionar(exchange);
    }

    static Produto buscarProduto(int codigo) {

        for (Produto produto : produtos) {
            if (produto.codigo == codigo) {
                return produto;
            }
        }

        return null;
    }

    static String montarTabela() {

        StringBuilder tabela = new StringBuilder();

        if (produtos.isEmpty()) {
            return "<tr><td colspan='4'>Nenhum produto cadastrado.</td></tr>";
        }

        for (Produto p : produtos) {

            tabela.append("<tr>");
            tabela.append("<td>").append(p.codigo).append("</td>");
            tabela.append("<td>").append(escapar(p.descricao)).append("</td>");
            tabela.append("<td>").append(p.quantidade).append("</td>");
            tabela.append("<td>R$ ").append(String.format(
                java.util.Locale.forLanguageTag("pt-BR"),
                "%.2f", p.valor
            )).append("</td>");
            tabela.append("</tr>");
        }

        return tabela.toString();
    }

    static String escapar(String texto) {
        return texto.replace("&", "&amp;")
                    .replace("<", "&lt;")
                    .replace(">", "&gt;")
                    .replace("\"", "&quot;")
                    .replace("'", "&#39;");
    }

    static Map<String, String> lerDados(
        HttpExchange exchange
    ) throws IOException {

        String corpo = new String(
            exchange.getRequestBody().readAllBytes(),
            StandardCharsets.UTF_8
        );

        Map<String, String> dados = new HashMap<>();

        for (String parte : corpo.split("&")) {
            String[] campo = parte.split("=", 2);

            String chave = URLDecoder.decode(
                campo[0], StandardCharsets.UTF_8
            );

            String valor = campo.length > 1
                ? URLDecoder.decode(campo[1], StandardCharsets.UTF_8)
                : "";

            dados.put(chave, valor);
        }

        return dados;
    }

    static void redirecionar(HttpExchange exchange)
        throws IOException {

        exchange.getResponseHeaders().add("Location", "/");
        exchange.sendResponseHeaders(303, -1);
        exchange.close();
    }

    static void responder(
        HttpExchange exchange,
        String conteudo,
        String tipo
    ) throws IOException {

        byte[] bytes = conteudo.getBytes(StandardCharsets.UTF_8);

        exchange.getResponseHeaders().set("Content-Type", tipo);
        exchange.sendResponseHeaders(200, bytes.length);
        exchange.getResponseBody().write(bytes);
        exchange.close();
    }
}
