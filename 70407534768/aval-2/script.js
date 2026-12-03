
import java.util.Scanner;

public class Questionario {

    public static void main(String[] args) {

        Scanner entrada = new Scanner(System.in);

        String[] perguntas = {
            "1. O que são plataformas estudantis?",
            "2. Qual é a função do Google Classroom?",
            "3. Para que serve o Moodle?",
            "4. Qual é uma vantagem das plataformas estudantis?",
            "5. O que é o Google Classroom?",
            "6. Como as plataformas ajudam os professores?",
            "7. O que é uma aula online?",
            "8. Qual cuidado devemos ter ao utilizar plataformas estudantis?",
            "9. O que é uma avaliação digital?",
            "10. Qual é o principal objetivo da tecnologia na educação?"
        };

        String[][] alternativas = {
            {
                "A) Jogos de entretenimento",
                "B) Sistemas digitais que apoiam o ensino",
                "C) Redes sociais",
                "D) Editores de imagens"
            },
            {
                "A) Editar vídeos",
                "B) Comprar produtos",
                "C) Organizar tarefas e atividades escolares",
                "D) Criar jogos"
            },
            {
                "A) Gerenciar cursos e atividades de aprendizagem",
                "B) Fazer compras",
                "C) Assistir filmes",
                "D) Editar fotos"
            },
            {
                "A) Impedir o acesso aos conteúdos",
                "B) Eliminar os estudos",
                "C) Dificultar a comunicação",
                "D) Facilitar o acesso aos materiais"
            },
            {
                "A) Aplicativo de transporte",
                "B) Ferramenta de gerenciamento de turmas",
                "C) Jogo de perguntas",
                "D) Editor de músicas"
            },
            {
                "A) Impedindo o contato",
                "B) Eliminando as aulas",
                "C) Organizando conteúdos e avaliações",
                "D) Substituindo os livros por jogos"
            },
            {
                "A) Aula realizada pela internet",
                "B) Aula sem professor",
                "C) Aula presencial",
                "D) Reunião informal"
            },
            {
                "A) Compartilhar senhas",
                "B) Publicar dados pessoais",
                "C) Utilizar qualquer link",
                "D) Proteger senhas e informações pessoais"
            },
            {
                "A) Conversa informal",
                "B) Avaliação realizada com ferramentas digitais",
                "C) Jogo sem perguntas",
                "D) Atividade sem objetivos"
            },
            {
                "A) Substituir estudantes",
                "B) Impedir o conhecimento",
                "C) Melhorar o ensino e a aprendizagem",
                "D) Acabar com as atividades"
            }
        };

        char[] gabarito = {
            'B', 'C', 'A', 'D', 'B',
            'C', 'A', 'D', 'B', 'C'
        };

        char[] respostas = new char[10];

        int pontos = 0;

        System.out.println("================================");
        System.out.println(" QUESTIONARIO ESTUDANTIL");
        System.out.println(" Tema: Plataformas Estudantis");
        System.out.println("================================");

        for (int i = 0; i < perguntas.length; i++) {

            System.out.println("\n" + perguntas[i]);

            for (int j = 0; j < 4; j++) {
                System.out.println(alternativas[i][j]);
            }

            System.out.print("Sua resposta (A/B/C/D): ");

            String resposta = entrada.next().toUpperCase();

            while (!resposta.matches("[ABCD]")) {
                System.out.print("Resposta invalida! Digite A, B, C ou D: ");
                resposta = entrada.next().toUpperCase();
            }

            respostas[i] = resposta.charAt(0);

            if (respostas[i] == gabarito[i]) {
                pontos++;
            }
        }

        System.out.println("\n================================");
        System.out.println("       RESULTADO FINAL");
        System.out.println("================================");

        System.out.println("Voce acertou " + pontos + " de 10 questoes!");

        if (pontos == 10) {
            System.out.println("Excelente! Voce acertou tudo!");
        } else if (pontos >= 7) {
            System.out.println("Muito bem! Otimo resultado!");
        } else if (pontos >= 5) {
            System.out.println("Bom trabalho! Continue estudando!");
        } else {
            System.out.println("Continue estudando e tente novamente!");
        }

        System.out.println("\n========== GABARITO ==========");

        for (int i = 0; i < 10; i++) {

            System.out.println(
                "Questao " + (i + 1) +
                " | Sua resposta: " + respostas[i] +
                " | Correta: " + gabarito[i] +
                (respostas[i] == gabarito[i] ? " - ACERTOU" : " - ERROU")
            );
        }

        System.out.println("==============================");

        entrada.close();
    }
}
