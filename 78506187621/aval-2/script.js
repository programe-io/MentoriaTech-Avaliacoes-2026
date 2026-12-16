<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Trap de Batom</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            background: #F7F1E8;
            color: #2B211D;
            font-family: Arial, Helvetica, sans-serif;
        }

        /* MENU */
        nav {
            background: #800000;
            color: white;
            padding: 22px 7%;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        nav h2 {
            font-family: Georgia, serif;
            letter-spacing: 2px;
        }

        nav p {
            font-size: 13px;
            opacity: 0.85;
        }

        /* BANNER */
        .banner {
            min-height: 500px;
            display: flex;
            align-items: center;
            padding: 70px 8%;

            background:
                linear-gradient(
                    90deg,
                    rgba(43, 33, 29, 0.75),
                    rgba(43, 33, 29, 0.15)
                ),
                url("imagens/banner.jpg");

            background-size: cover;
            background-position: center;
            border-radius: 0 0 35px 35px;
        }

        .banner-texto {
            max-width: 650px;
            color: white;
        }

        .numero {
            color: #e2bdb2;
            font-size: 14px;
            letter-spacing: 3px;
            margin-bottom: 15px;
        }

        .banner h1 {
            font-family: Georgia, serif;
            font-size: clamp(55px, 9vw, 100px);
            line-height: 0.9;
            text-transform: uppercase;
        }

        .banner h1 span {
            color: #A00020;
        }

        .banner p {
            max-width: 500px;
            margin-top: 25px;
            line-height: 1.7;
            color: #f7eee9;
        }

        /* CONTEÚDO */
        main {
            width: 86%;
            max-width: 1150px;
            margin: auto;
        }

        /* INTRODUÇÃO */
        .introducao {
            display: grid;
            grid-template-columns: 1fr 1.5fr;
            gap: 50px;
            margin-top: 90px;
            align-items: center;
        }

        .introducao h2 {
            font-family: Georgia, serif;
            font-size: 42px;
            color: #800000;
        }

        .texto-lateral {
            border-left: 2px solid #800000;
            padding-left: 25px;
        }

        .texto-lateral p {
            line-height: 1.8;
            color: #5d504b;
        }

        /* TÍTULOS */
        .titulo-secao {
            margin-top: 100px;
            margin-bottom: 35px;
            display: flex;
            align-items: end;
            justify-content: space-between;
        }

        .titulo-secao h2 {
            font-family: Georgia, serif;
            font-size: 40px;
            color: #800000;
        }

        .titulo-secao span {
            font-size: 13px;
            color: #806e68;
            letter-spacing: 2px;
        }

        /* POSTAGENS */
        .artista {
            display: grid;
            grid-template-columns: 1fr 1fr;
            background: #fffaf5;
            border: 1px solid #d6bdb4;
            border-radius: 25px;
            overflow: hidden;
            margin-bottom: 35px;
            transition: 0.3s;
        }

        .artista:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 25px rgba(60, 30, 25, 0.12);
        }

        .artista img {
            width: 100%;
            height: 100%;
            min-height: 390px;
            object-fit: cover;
            display: block;
        }

        .artista-texto {
            padding: 40px;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .artista-texto small {
            color: #800000;
            font-size: 12px;
            letter-spacing: 2px;
        }

        .artista-texto h3 {
            font-family: Georgia, serif;
            font-size: 38px;
            margin: 10px 0 18px;
            color: #2B211D;
        }

        .artista-texto h4 {
            font-family: Georgia, serif;
            color: #800000;
            font-size: 22px;
            margin-bottom: 10px;
        }

        .artista-texto p {
            color: #5d504b;
            font-size: 15px;
            line-height: 1.7;
            margin-bottom: 12px;
        }

        /* OPINIÃO */
        .opiniao {
            margin-top: 25px;
            padding: 22px;
            background: #ead9d1;
            border-left: 4px solid #A00020;
            border-radius: 14px;
        }

        .opiniao strong {
            display: block;
            color: #800000;
            font-family: Georgia, serif;
            margin-bottom: 8px;
        }

        .opiniao p {
            font-size: 14px;
            line-height: 1.6;
            color: #2B211D;
            margin-bottom: 0;
        }

        /* SENSAÇÕES */
        .sensacoes {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 20px;
        }

        .sensacoes span {
            border: 1px solid #c9aaa0;
            padding: 7px 12px;
            border-radius: 20px;
            font-size: 12px;
            color: #800000;
            background: #fffaf5;
        }

        /* CURTIDAS INDIVIDUAIS */
        .curtir-postagem {
            margin-top: 25px;
            align-self: flex-start;

            background: #800000;
            color: white;

            border: none;
            border-radius: 30px;

            padding: 12px 20px;

            cursor: pointer;
            font-size: 15px;
            font-weight: bold;

            transition: 0.3s;
        }

        .curtir-postagem:hover {
            background: #A00020;
            transform: scale(1.04);
        }

        .curtir-postagem.curtido {
            background: #A00020;
        }

        /* FRASE */
        .frase {
            margin: 100px 0;
            display: grid;
            grid-template-columns: 1fr 2fr;
            gap: 40px;
            align-items: center;
        }

        .frase-numero {
            font-size: 90px;
            font-family: Georgia, serif;
            color: #d8b9ae;
        }

        .frase-texto {
            border-top: 2px solid #800000;
            padding-top: 25px;
        }

        .frase-texto h2 {
            font-family: Georgia, serif;
            font-size: 42px;
            color: #800000;
        }

        .frase-texto p {
            margin-top: 15px;
            max-width: 650px;
            line-height: 1.7;
            color: #5d504b;
        }

        /* BLOCO FINAL */
        .final {
            background: #800000;
            color: white;
            padding: 45px;
            border-radius: 25px;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 30px;
        }

        .final-item {
            border-left: 1px solid #c98578;
            padding-left: 20px;
        }

        .final-item span {
            color: #e5bbb1;
            font-size: 12px;
            letter-spacing: 2px;
        }

        .final-item h3 {
            font-family: Georgia, serif;
            font-size: 24px;
            margin: 10px 0;
        }

        .final-item p {
            color: #f1dcd7;
            font-size: 14px;
            line-height: 1.6;
        }

        /* RODAPÉ */
        footer {
            margin-top: 90px;
            padding: 35px 8%;
            background: #dfc8bf;
            display: flex;
            justify-content: space-between;
            color: #4c3934;
        }

        footer strong {
            color: #800000;
        }

        /* CELULAR */
        @media (max-width: 800px) {
            nav p {
                display: none;
            }

            .banner {
                min-height: 430px;
            }

            .introducao {
                grid-template-columns: 1fr;
            }

            .artista {
                grid-template-columns: 1fr;
            }

            .artista img {
                min-height: 350px;
            }

            .artista-texto {
                padding: 30px;
            }

            .frase {
                grid-template-columns: 1fr;
            }

            .frase-numero {
                font-size: 60px;
            }

            .final {
                grid-template-columns: 1fr;
            }

            footer {
                display: block;
            }
        }

    </style>
</head>

<body>

    <!-- MENU -->
    <nav>
        <h2>TRAP DE BATOM</h2>
        <p>MÚSICA • ARTE • CULTURA</p>
    </nav>

    <!-- BANNER -->
    <header class="banner">
        <div class="banner-texto">
            <div class="numero">
                01 / CENA URBANA
            </div>

            <h1>
                Trap
                <span>de Batom</span>
            </h1>

            <p>
                Um espaço para conhecer artistas, ouvir suas músicas
                e falar sobre aquilo que elas fazem você sentir.
            </p>
        </div>
    </header>

    <main>

        <!-- INTRODUÇÃO -->
        <section class="introducao">

            <h2>
                Mais que<br>
                música.
            </h2>

            <div class="texto-lateral">

                <p>
                    Este blog apresenta artistas da cena urbana
                    e, além de falar sobre seus trabalhos, traz
                    uma visão pessoal sobre a experiência de ouvir
                    suas músicas.
                </p>

                <br>

                <p>
                    Porque algumas músicas não são apenas músicas.
                    Elas possuem uma atmosfera, uma energia e uma
                    sensação diferente para quem escuta. Cada artista
                    possui uma identidade própria, e conhecer essas
                    diferenças também faz parte da experiência de ouvir.
                </p>

                <br>

                <p>
                    Aqui, a música é observada não apenas pelo som,
                    mas também pela estética, pela personalidade e
                    pelas emoções que consegue despertar.
                </p>

            </div>
        </section>

        <!-- ARTISTAS -->
        <section>

            <div class="titulo-secao">
                <h2>Artistas</h2>
                <span>02 / EXPERIÊNCIAS</span>
            </div>

            <!-- TASHA & TRACIE -->
            <article class="artista">

                <img
                    src="https://i.postimg.cc/4NSgPm0R/IMG-20261002-WA0140.jpg"
                    alt="Tasha & Tracie"
                >

                <div class="artista-texto">

                    <small>RAP • TRAP • CULTURA URBANA</small>

                    <h3>Tasha & Tracie</h3>

                    <h4>Sobre a dupla</h4>

                    <p>
                        Tasha & Tracie são irmãs gêmeas paulistanas que
                        construíram uma trajetória que vai muito além
                        da música. Antes de se consolidarem como rappers,
                        as duas já trabalhavam com moda e criaram o blog
                        Expensive $hit, usando roupas, fotografia e
                        internet como formas de expressão.
                    </p>

                    <p>
                        Na música, a dupla passou a unir rap, trap e funk
                        com uma estética muito própria. Suas produções
                        também dialogam com temas como identidade,
                        autoestima, cultura negra, vivência periférica
                        e liberdade. Além de MCs, Tasha e Tracie também
                        atuam em diferentes áreas criativas, como moda,
                        direção de arte e produção cultural.
                    </p>

                    <div class="opiniao">
                        <strong>Minha experiência</strong>

                        <p>
                            O que mais chama minha atenção em Tasha &
                            Tracie é a identidade que existe em tudo o
                            que elas fazem. A música, o estilo, os visuais
                            e a maneira como elas se apresentam parecem
                            fazer parte de uma mesma linguagem. Quando
                            escuto suas músicas, sinto uma mistura de
                            confiança, atitude e personalidade, como se
                            cada faixa tivesse uma presença muito própria.
                        </p>
                    </div>

                    <div class="sensacoes">
                        <span>Atmosfera</span>
                        <span>Flow</span>
                        <span>Identidade</span>
                    </div>

                    <button class="curtir-postagem" type="button">
                        ♡ Curtir <span class="contador">0</span>
                    </button>

                </div>
            </article>

            <!-- DUQUESA -->
            <article class="artista">

                <img
                    src="https://i.postimg.cc/9M6xzH8K/IMG-20261002-WA0141.jpg"
                    alt="Duquesa"
                >

                <div class="artista-texto">

                    <small>RAP • TRAP • R&B</small>

                    <h3>Duquesa</h3>

                    <h4>Sobre a artista</h4>

                    <p>
                        Duquesa, nome artístico de Jeysa Ribeiro, é uma
                        cantora e compositora baiana de Feira de Santana.
                        Sua trajetória musical começou ainda na adolescência
                        e, ao longo dos anos, ela desenvolveu uma identidade
                        que passeia por diferentes sonoridades dentro da
                        música urbana.
                    </p>

                    <p>
                        Seu trabalho transita principalmente entre rap,
                        trap e R&B, combinando diferentes tipos de produção
                        com uma interpretação que pode ser intensa,
                        confiante e também mais sentimental. Essa mistura
                        ajuda a construir uma identidade musical que não
                        fica presa a apenas um gênero.
                    </p>

                    <div class="opiniao">
                        <strong>Minha experiência</strong>

                        <p>
                            Quando ouço Duquesa, uma das coisas que mais
                            percebo é a força da interpretação. Existe uma
                            mistura interessante entre momentos mais suaves
                            e outros em que a música ganha mais intensidade.
                            Para mim, o som dela tem personalidade e consegue
                            criar uma atmosfera própria, principalmente
                            quando a voz e a produção trabalham juntas.
                        </p>
                    </div>

                    <div class="sensacoes">
                        <span>Voz</span>
                        <span>Beat</span>
                        <span>Clima</span>
                    </div>

                    <button class="curtir-postagem" type="button">
                        ♡ Curtir <span class="contador">0</span>
                    </button>

                </div>
            </article>

            <!-- NANDATSUNAMI -->
            <article class="artista">

                <img
                    src="https://i.postimg.cc/sD9nf8Yd/IMG-20261002-WA0142.jpg"
                    alt="NandaTsunami"
                >

                <div class="artista-texto">

                    <small>RAP • TRAP • AUTORAL</small>

                    <h3>NandaTsunami</h3>

                    <h4>Sobre a artista</h4>

                    <p>
                        NandaTsunami é uma artista da nova geração do rap
                        brasileiro que vem construindo sua identidade
                        através de versos confessionais e uma relação muito
                        forte entre música e sentimentos. Seu trabalho
                        explora diferentes lados da experiência pessoal
                        e da vida cotidiana.
                    </p>

                    <p>
                        Em seu álbum de estreia, "É Disso Que Eu Me
                        Alimento", a artista transforma experiências,
                        conflitos e processos de autoconhecimento em
                        música. O projeto apresenta uma visão mais íntima
                        da artista e mostra como o rap também pode ser
                        utilizado para transformar sentimentos complexos
                        em arte.
                    </p>

                    <div class="opiniao">
                        <strong>Minha experiência</strong>

                        <p>
                            O que mais me chama atenção em NandaTsunami
                            é justamente essa sensação de que existe algo
                            pessoal por trás das músicas. O som transmite
                            uma atmosfera mais intensa e reflexiva, mas
                            sem perder a identidade do rap. É o tipo de
                            artista que faz a música parecer uma conversa
                            com sentimentos que nem sempre são fáceis
                            de explicar.
                        </p>
                    </div>

                    <div class="sensacoes">
                        <span>Som</span>
                        <span>Flow</span>
                        <span>Intensidade</span>
                    </div>

                    <button class="curtir-postagem" type="button">
                        ♡ Curtir <span class="contador">0</span>
                    </button>

                </div>
            </article>

            <!-- MC LUANNA -->
            <article class="artista">

                <img
                    src="https://i.postimg.cc/sgGv4Fw4/IMG-20261002-WA0143.jpg"
                    alt="MC Luanna"
                >

                <div class="artista-texto">

                    <small>RAP • TRAP • FUNK</small>

                    <h3>MC Luanna</h3>

                    <h4>Sobre a artista</h4>

                    <p>
                        MC Luanna, nome artístico de Luana Santos Oliveira,
                        é uma rapper e compositora baiana que cresceu em
                        São Paulo. Antes de se dedicar completamente à
                        música, trabalhou como técnica em saúde bucal e
                        também teve contato com a dança.
                    </p>

                    <p>
                        Sua carreira musical começou a ganhar forma durante
                        a pandemia, quando passou a compartilhar suas
                        composições e lançou seu primeiro single, "Kit Rosa",
                        em 2020. Seu trabalho transita entre rap, trap e
                        funk e aborda temas ligados à identidade,
                        relacionamentos, afetividade, experiências pessoais
                        e à vivência de mulheres negras e periféricas.
                    </p>

                    <div class="opiniao">
                        <strong>Minha experiência</strong>

                        <p>
                            MC Luanna tem uma presença muito marcante.
                            Gosto da forma como ela consegue misturar
                            diferentes referências sem perder sua
                            personalidade. Em algumas músicas, o som parece
                            mais direto e confiante; em outras, existe
                            um lado mais íntimo e sentimental. Essa diferença
                            entre força e vulnerabilidade deixa o trabalho
                            dela ainda mais interessante para mim.
                        </p>
                    </div>

                    <div class="sensacoes">
                        <span>Energia</span>
                        <span>Ritmo</span>
                        <span>Presença</span>
                    </div>

                    <button class="curtir-postagem" type="button">
                        ♡ Curtir <span class="contador">0</span>
                    </button>

                </div>
            </article>

            <!-- AJULIACOSTA -->
            <article class="artista">

                <img
                    src="https://i.postimg.cc/V6g6kzkY/IMG-20261002-WA0144.jpg"
                    alt="Ajuliacosta"
                >

                <div class="artista-texto">

                    <small>RAP • TRAP • CULTURA URBANA</small>

                    <h3>Ajuliacosta</h3>

                    <h4>Sobre a artista</h4>

                    <p>
                        Ajuliacosta, nome artístico de Júlia Costa, é
                        rapper, cantora, compositora e empresária de
                        Mogi das Cruzes, em São Paulo. Sua relação com
                        o rap começou ainda na adolescência, quando
                        passou a escrever letras e participar de
                        batalhas de rima.
                    </p>

                    <p>
                        Além da música, Ajuliacosta também possui uma
                        forte ligação com moda e criação. Sua identidade
                        artística combina rap, estética urbana,
                        experiências pessoais e referências da cultura
                        periférica. Entre seus trabalhos estão o EP
                        "AJU", o álbum "Brutas Amam, Choram e Sentem Raiva"
                        e o projeto "Novo Testamento", lançado em 2025.
                    </p>

                    <div class="opiniao">
                        <strong>Minha experiência</strong>

                        <p>
                            Para mim, Ajuliacosta é uma artista que chama
                            atenção principalmente pela personalidade.
                            Existe uma sensação de autenticidade no jeito
                            como música, estética e moda aparecem juntas
                            em seu trabalho. Quando escuto suas músicas,
                            percebo uma energia muito própria e uma
                            identidade que não parece tentar seguir
                            um único padrão.
                        </p>
                    </div>

                    <div class="sensacoes">
                        <span>Rap</span>
                        <span>Identidade</span>
                        <span>Produção</span>
                    </div>

                    <button class="curtir-postagem" type="button">
                        ♡ Curtir <span class="contador">0</span>
                    </button>

                </div>
            </article>

        </section>

        <!-- FRASE -->
        <section class="frase">

            <div class="frase-numero">
                03
            </div>

            <div class="frase-texto">

                <h2>
                    Algumas músicas
                    ficam.
                </h2>

                <p>
                    Não necessariamente porque são perfeitas,
                    mas porque conseguem provocar alguma coisa
                    em quem escuta. Às vezes é uma letra, uma voz,
                    uma batida ou simplesmente a lembrança de um
                    momento. A música consegue transformar uma
                    experiência comum em alguma coisa que permanece.
                </p>

            </div>
        </section>

        <!-- BLOCO FINAL -->
        <section class="final">

            <div class="final-item">
                <span>01</span>
                <h3>Som</h3>

                <p>
                    A produção, os beats, as vozes e todos os elementos
                    que formam a identidade musical de cada artista.
                </p>
            </div>

            <div class="final-item">
                <span>02</span>
                <h3>Sensação</h3>

                <p>
                    Aquilo que uma música transmite quando começa a
                    tocar e as emoções que podem surgir durante a
                    experiência de ouvir.
                </p>
            </div>

            <div class="final-item">
                <span>03</span>
                <h3>Opinião</h3>

                <p>
                    A experiência pessoal de ouvir, conhecer e
                    interpretar o trabalho de cada artista,
                    porque cada pessoa pode sentir uma música
                    de uma maneira diferente.
                </p>
            </div>

        </section>

    </main>

    <!-- RODAPÉ -->
    <footer>

        <strong>TRAP DE BATOM</strong>

        <span>
            um projeto de: Maria Izabele
        </span>

    </footer>

    <!-- SCRIPT DAS CURTIDAS -->
    <script>

        const botoesCurtir = document.querySelectorAll(".curtir-postagem");

        botoesCurtir.forEach(function(botao) {

            let curtido = false;
            let quantidade = 0;

            botao.addEventListener("click", function() {

                if (!curtido) {

                    quantidade++;
                    curtido = true;

                    botao.classList.add("curtido");

                    botao.innerHTML =
                        "♥️ Curtido <span class='contador'>" +
                        quantidade +
                        "</span>";

                } else {

                    quantidade--;
                    curtido = false;

                    botao.classList.remove("curtido");

                    botao.innerHTML =
                        "♡ Curtir <span class='contador'>" +
                        quantidade +
                        "</span>";

                }

            });

        });

    </script>

</body>
</html>