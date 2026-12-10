
import com.sun.net.httpserver.HttpServer;
import java.io.*;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.*;

public class Main {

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

    static List<Tarefa> tarefas = new ArrayList<>();
    static int proximoCodigo = 1;

    public static void main(String[] args) throws Exception {
        HttpServer servidor = HttpServer.create(
            new InetSocketAddress(8080), 0
        );

        servidor.createContext("/", troca -> {
            String html = gerarPagina();
            responder(troca, html, "text/html; charset=UTF-8");
        });

        servidor.createContext("/style.css", troca -> {
            String css = new String(
                Main.class.getResourceAsStream("/style.css").readAllBytes(),
                StandardCharsets.UTF_8
            );
            responder(troca, css, "text/css; charset=UTF-8");
        });

        servidor.createContext("/cadastrar", troca -> {
            Map<String, String> dados = lerDados(troca);
            String titulo = dados.getOrDefault("titulo", "").trim();

            int prioridade = Integer.parseInt(
                dados.getOrDefault("prioridade", "0")
            );

            if (titulo.length() >= 5 &&
                prioridade >= 1 && prioridade <= 3) {
                tarefas.add(new Tarefa(
                    proximoCodigo++, titulo, prioridade
                ));
            }

            redirecionar(troca);
        });

        servidor.createContext("/concluir", troca -> {
            Map<String, String> dados = lerDados(troca);
            int codigo = Integer.parseInt(dados.get("codigo"));

            for (Tarefa tarefa : tarefas) {
                if (tarefa.codigo == codigo) {
                    tarefa.concluida = true;
                }
            }

            redirecionar(troca);
        });

        servidor.createContext("/alterar-prioridade", troca -> {
            Map<String, String> dados = lerDados(troca);
            int codigo = Integer.parseInt(dados.get("codigo"));
            int prioridade = Integer.parseInt(dados.get("prioridade"));

            if (prioridade >= 1 && prioridade <= 3) {
                for (Tarefa tarefa : tarefas) {
                    if (tarefa.codigo == codigo) {
                        tarefa.prioridade = prioridade;
                    }
                }
            }

            redirecionar(troca);
        });

        servidor.start();
        System.out.println("Servidor iniciado em http://localhost:8080");
    }

    static Map<String, String> lerDados(
        com.sun.net.httpserver.HttpExchange troca
    ) throws IOException {
        String corpo = new String(
            troca.getRequestBody().readAllBytes(),
            StandardCharsets.UTF_8
        );

        Map<String, String> dados = new HashMap<>();

        for (String campo : corpo.split("&")) {
            String[] partes = campo.split("=", 2);

            if (partes.length == 2) {
                dados.put(
                    URLDecoder.decode(partes[0], StandardCharsets.UTF_8),
                    URLDecoder.decode(partes[1], StandardCharsets.UTF_8)
                );
            }
        }

        return dados;
    }

    static void responder(
        com.sun.net.httpserver.HttpExchange troca,
        String conteudo,
        String tipo
    ) throws IOException {
        byte[] bytes = conteudo.getBytes(StandardCharsets.UTF_8);
        troca.getResponseHeaders().set("Content-Type", tipo);
        troca.sendResponseHeaders(200, bytes.length);
        troca.getResponseBody().write(bytes);
        troca.close();
    }

    static void redirecionar(
        com.sun.net.httpserver.HttpExchange troca
    ) throws IOException {
        troca.getResponseHeaders().set("Location", "/");
        troca.sendResponseHeaders(303, -1);
        troca.close();
    }

    static String escapar(String texto) {
        return texto.replace("&", "&amp;")
                    .replace("<", "&lt;")
                    .replace(">", "&gt;")
                    .replace("\"", "&quot;")
                    .replace("'", "&#39;");
    }

    static String gerarPagina() {
        StringBuilder linhas = new StringBuilder();

        for (Tarefa t : tarefas) {
            linhas.append("<tr>")
                .append("<td>").append(t.codigo).append("</td>")
                .append("<td>").append(escapar(t.titulo)).append("</td>")
                .append("<td>").append(t.prioridade).append("</td>")
                .append("<td>")
                .append(t.concluida ? "Concluída" : "Pendente")
                .append("</td><td>");

            if (!t.concluida) {
                linhas.append("""
                    <form action="/concluir" method="post">
                        <input type="hidden" name="codigo"
                               value="%d">
                        <button>Concluir</button>
                    </form>
                    """.formatted(t.codigo));
            }

            linhas.append("""
                <form action="/alterar-prioridade" method="post">
                    <input type="hidden" name="codigo" value="%d">
                    <select name="prioridade">
                        <option value="1">1 - Alta</option>
                        <option value="2">2 - Média</option>
                        <option value="3">3 - Baixa</option>
                    </select>
                    <button>Alterar</button>
                </form>
                </td></tr>
                """.formatted(t.codigo));
        }

        return """
            <!DOCTYPE html>
            <html lang="pt-BR">
            <head>
                <meta charset="UTF-8">
                <title>Gerenciador de Tarefas</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <main class="container">
                    <h1>Gerenciador de Tarefas</h1>

                    <section class="card">
                        <h2>Cadastrar nova tarefa</h2>
                        <form action="/cadastrar" method="post">
                            <label>Título:</label>
                            <input type="text" name="titulo"
                                   minlength="5" required
                                   placeholder="Digite a tarefa">

                            <label>Prioridade:</label>
                            <select name="prioridade" required>
                                <option value="1">1 - Alta</option>
                                <option value="2">2 - Média</option>
                                <option value="3">3 - Baixa</option>
                            </select>

                            <button type="submit">Cadastrar tarefa</button>
                        </form>
                    </section>

                    <section class="card">
                        <h2>Lista de tarefas</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th>Código</th>
                                    <th>Título</th>
                                    <th>Prioridade</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                %s
                            </tbody>
                        </table>
                    </section>
                </main>
            </body>
            </html>
            """.formatted(linhas);
    }
}
