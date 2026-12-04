
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.util.ArrayList;
import java.util.Random;

public class EcoRunner extends JPanel implements ActionListener {

    Timer timer;
    int jogador = 1;
    int pontos = 0;
    int velocidade = 5;
    boolean jogoAtivo = false;
    boolean pulando = false;

    int alturaPulo = 0;

    Random random = new Random();

    ArrayList<Objeto> objetos = new ArrayList<>();

    public EcoRunner() {

        setPreferredSize(new Dimension(420, 650));
        setBackground(new Color(150, 220, 180));

        timer = new Timer(30, this);

        setFocusable(true);

        addKeyListener(new KeyAdapter() {
            public void keyPressed(KeyEvent e) {

                if (!jogoAtivo) return;

                if (e.getKeyCode() == KeyEvent.VK_LEFT) {
                    jogador = Math.max(0, jogador - 1);
                }

                if (e.getKeyCode() == KeyEvent.VK_RIGHT) {
                    jogador = Math.min(2, jogador + 1);
                }

                if (e.getKeyCode() == KeyEvent.VK_UP) {
                    pulando = true;
                    alturaPulo = 90;
                }
            }
        });
    }

    void iniciarJogo() {
        objetos.clear();
        pontos = 0;
        jogador = 1;
        velocidade = 5;
        jogoAtivo = true;
        timer.start();
        requestFocusInWindow();
    }

    public void actionPerformed(ActionEvent e) {

        if (!jogoAtivo) return;

        pontos++;

        if (pontos % 500 == 0) {
            velocidade++;
        }

        if (random.nextInt(30) == 0) {
            int pista = random.nextInt(3);
            boolean moeda = random.nextBoolean();

            objetos.add(new Objeto(pista, -40, moeda));
        }

        for (int i = objetos.size() - 1; i >= 0; i--) {

            Objeto obj = objetos.get(i);
            obj.y += velocidade;

            int xJogador = 70 + jogador * 140;
            int xObjeto = 70 + obj.pista * 140;

            if (obj.y > 510 && obj.y < 590 &&
                xJogador == xObjeto) {

                if (obj.moeda) {
                    pontos += 100;
                    objetos.remove(i);
                    continue;
                } else if (!pulando) {
                    jogoAtivo = false;
                    timer.stop();
                    JOptionPane.showMessageDialog(
                        this,
                        "Game Over! Pontuação: " + pontos
                    );
                    continue;
                }
            }

            if (obj.y > 650) {
                objetos.remove(i);
            }
        }

        if (pulando) {
            alturaPulo -= 10;

            if (alturaPulo <= 0) {
                alturaPulo = 0;
                pulando = false;
            }
        }

        repaint();
    }

    protected void paintComponent(Graphics g) {

        super.paintComponent(g);

        Graphics2D g2 = (Graphics2D) g;

        // Céu e cenário
        g.setColor(new Color(100, 200, 230));
        g.fillRect(0, 0, 420, 650);

        // Estrada
        g.setColor(Color.DARK_GRAY);
        g.fillRect(40, 0, 340, 650);

        // Divisões das pistas
        g.setColor(Color.WHITE);

        for (int y = 0; y < 650; y += 80) {
            g.fillRect(150, y, 4, 40);
            g.fillRect(265, y, 4, 40);
        }

        // Jogador
        int x = 70 + jogador * 140;

        g.setFont(new Font("Arial", Font.BOLD, 45));
        g.drawString("🏃", x - 25, 570 - alturaPulo);

        // Objetos
        for (Objeto obj : objetos) {

            int ox = 70 + obj.pista * 140;

            if (obj.moeda) {
                g.setColor(Color.YELLOW);
                g.fillOval(ox - 15, obj.y, 30, 30);
                g.setColor(Color.ORANGE);
                g.drawOval(ox - 15, obj.y, 30, 30);
            } else {
                g.setColor(Color.RED);
                g.fillRoundRect(ox - 20, obj.y, 40, 40, 10, 10);
            }
        }

        // Pontuação
        g.setColor(Color.WHITE);
        g.setFont(new Font("Arial", Font.BOLD, 22));
        g.drawString("Pontos: " + pontos, 15, 30);

        if (!jogoAtivo) {
            g.setColor(Color.BLACK);
            g.setFont(new Font("Arial", Font.BOLD, 25));
            g.drawString("ECO RUNNER", 115, 280);

            g.setFont(new Font("Arial", Font.PLAIN, 16));
            g.drawString("Clique em JOGAR para começar", 90, 320);
        }
    }

    class Objeto {
        int pista;
        int y;
        boolean moeda;

        Objeto(int pista, int y, boolean moeda) {
            this.pista = pista;
            this.y = y;
            this.moeda = moeda;
        }
    }

    public static void main(String[] args) {

        JFrame janela = new JFrame("ECO RUNNER");

        EcoRunner jogo = new EcoRunner();

        JButton botao = new JButton("JOGAR");

        botao.addActionListener(e -> jogo.iniciarJogo());

        janela.setLayout(new BorderLayout());

        janela.add(jogo, BorderLayout.CENTER);
        janela.add(botao, BorderLayout.SOUTH);

        janela.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        janela.pack();
        janela.setLocationRelativeTo(null);
        janela.setVisible(true);
    }
}
