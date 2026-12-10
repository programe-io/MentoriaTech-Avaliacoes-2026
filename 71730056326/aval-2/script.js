
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.*;

public class GerenciadorTarefas {

    static List<Tarefa> tarefas = new ArrayList<>();

    static class Tarefa {
        int codigo;
        String titulo;
        int prioridade;
        boolean concluida;

        Tarefa(int codigo, String titulo, int prioridade) {
            this.codigo = codigo;
            this.titulo = titulo;
            this.prioridade = prioridade;
            this.concluida = false;
        }
    }

    public static void main(String[] args) throws IOException {

        HttpServer servidor = HttpServer.create(
            new InetSocketAddress(8080), 0
        );

        servidor.createContext("/", GerenciadorTarefas::inicio);
        servidor.createContext("/style.css", GerenciadorTarefas::css);
        servidor.createContext("/cadastrar", GerenciadorTarefas::cadastrar);
        servidor.createContext("/concluir", GerenciadorTarefas::concluir);
        servidor.createContext("/alterar-prioridade",
            GerenciadorTarefas::alterarPrioridade);

        servidor.start();

        System.out.println("Gerenciador de tarefas iniciado!");
        System.out.println("Acesse: http://localhost:8080");
    }

    static void inicio(HttpExchange exchange) throws IOException {

        String html = Files.readString(
            Path.of("web", "index.html")
        );

        html = html.replace(
            "{{TAREFAS}}", montarTabela()
        );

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
            String titulo = dados.get("titulo").trim();
            int prioridade = Integer.parseInt(dados.get("prioridade"));

            if (titulo.length() < 5 ||
                prioridade < 1 || prioridade > 3 ||
                buscarTarefa(codigo) != null) {

                redirecionar(exchange);
                return;
            }

            tarefas.add(new Tarefa(
                codigo, titulo, prioridade
            ));

        } catch (Exception e) {
            System.out.println("Erro ao cadastrar tarefa.");
        }

        redirecionar(exchange);
    }

    static void concluir(HttpExchange exchange) throws IOException {

        Map<String, String> dados = lerDados(exchange);

        try {
            int codigo = Integer.parseInt(dados.get("codigo"));

            Tarefa tarefa = buscarTarefa(codigo);

            if (tarefa != null) {
                tarefa.concluida = true;
            }

        } catch (Exception e) {
            System.out.println("Erro ao concluir tarefa.");
        }

        redirecionar(exchange);
    }

    static void alterarPrioridade(
        HttpExchange exchange
    ) throws IOException {

        Map<String, String> dados = lerDados(exchange);

        try {
            int codigo = Integer.parseInt(dados.get("codigo"));
            int prioridade = Integer.parseInt(dados.get("prioridade"));

            Tarefa tarefa = buscarTarefa(codigo);

            if (tarefa != null && prioridade >= 1 && prioridade <= 3) {
                tarefa.prioridade = prioridade;
            }

        } catch (Exception e) {
            System.out.println("Erro ao alterar prioridade.");
        }

        redirecionar(exchange);
    }

    static Tarefa buscarTarefa(int codigo) {

        for (Tarefa tarefa : tarefas) {
            if (tarefa.codigo == codigo) {
                return tarefa;
            }
        }

        return null;
    }

    static String montarTabela() {

        StringBuilder tabela = new StringBuilder();

        if (tarefas.isEmpty()) {
            return "<tr><td colspan='5'>Nenhuma tarefa cadastrada.</td></tr>";
        }

        for (Tarefa t : tarefas) {

            String status = t.concluida
                ? "Concluída" : "Pendente";

            String botao = t.concluida
                ? "Finalizada"
                : "<form action='/concluir' method='POST'>" +
                  "<input type='hidden' name='codigo' value='" +
                  t.codigo + "'>" +
                  "<button type='submit'>Concluir</button></form>";

            tabela.append("<tr>");

            tabela.append("<td>").append(t.codigo).append("</td>");

            tabela.append("<td>")
                  .append(escapar(t.titulo))
                  .append("</td>");

            tabela.append("<td>")
                  .append(nomePrioridade(t.prioridade))
                  .append("</td>");

            tabela.append("<td>")
                  .append(status)
                  .append("</td>");

            tabela.append("<td>")
                  .append(botao)
                  .append("</td>");

            tabela.append("</tr>");
        }

        return tabela.toString();
    }

    static String nomePrioridade(int prioridade) {

        switch (prioridade) {
            case 1:
                return "Alta";
            case 2:
                return "Média";
            case 3:
                return "Baixa";
            default:
                return "Inválida";
        }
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
