<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Luz, Câmera, Brasil!!</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #f4eee8;
    color: #30171b;
    font-family: Arial, sans-serif;
}

header {
    background: #651525;
    color: white;
    text-align: center;
    padding: 35px 15px;
    border-bottom: 6px solid #d39b35;
}

header h1 {
    font-family: Georgia, serif;
    font-size: clamp(32px, 7vw, 55px);
}

header p {
    color: #f3dca9;
    margin-top: 8px;
}

nav {
    background: #4b101c;
    padding: 14px;
    text-align: center;
    position: sticky;
    top: 0;
    z-index: 10;
}

nav a {
    color: #f3dca9;
    text-decoration: none;
    margin: 0 10px;
    font-size: 13px;
    font-weight: bold;
}

main {
    width: 94%;
    max-width: 720px;
    margin: 25px auto;
}

.apresentacao {
    background: #fffaf5;
    padding: 25px;
    border-radius: 12px;
    margin-bottom: 22px;
    border: 1px solid #e2cfc3;
}

.apresentacao h2 {
    color: #74182b;
    font-family: Georgia, serif;
    margin-bottom: 10px;
}

.publicacao {
    background: #fffaf5;
    border: 1px solid #e2cfc3;
    border-radius: 13px;
    margin-bottom: 24px;
    overflow: hidden;
    box-shadow: 0 4px 13px rgba(73,28,34,.09);
}

.usuario {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 17px;
}

.avatar {
    width: 43px;
    height: 43px;
    background: #74182b;
    color: #f3dca9;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: Georgia, serif;
    font-size: 19px;
    font-weight: bold;
}

.nome {
    font-weight: bold;
    color: #74182b;
}

.data {
    color: #967c76;
    font-size: 12px;
}

.conteudo {
    padding: 0 17px 15px;
    line-height: 1.6;
}

.conteudo h2 {
    font-family: Georgia, serif;
    color: #74182b;
    font-size: 24px;
    margin-bottom: 8px;
}

.conteudo p {
    color: #4b3638;
}

.publicacao img {
    width: 100%;
    max-height: 440px;
    object-fit: cover;
    display: block;
}

.acoes {
    padding: 13px 17px;
    border-bottom: 1px solid #eadbd1;
    display: flex;
    align-items: center;
    gap: 17px;
}

.acoes button {
    background: transparent;
    border: none;
    color: #74182b;
    font-size: 15px;
    cursor: pointer;
    font-weight: bold;
}

.acoes button:hover {
    color: #bd4156;
}

.contador {
    font-size: 13px;
    color: #795b57;
}

.legenda {
    padding: 13px 17px;
    color: #4b3638;
    line-height: 1.5;
}

.comentarios {
    padding: 0 17px 12px;
}

.comentario {
    margin: 12px 0;
    font-size: 14px;
    line-height: 1.5;
    color: #594344;
}

.comentario strong {
    color: #74182b;
    margin-right: 5px;
}

.form-comentario {
    display: flex;
    gap: 8px;
    padding: 12px 17px;
    border-top: 1px solid #eadbd1;
}

.form-comentario input {
    flex: 1;
    min-width: 0;
    padding: 11px;
    border: 1px solid #d8b19d;
    border-radius: 7px;
    background: white;
    outline: none;
}

.form-comentario button,
.publicar button {
    background: #74182b;
    color: white;
    border: none;
    border-radius: 7px;
    padding: 10px 14px;
    cursor: pointer;
}

.form-comentario button:hover,
.publicar button:hover {
    background: #a42c43;
}

.publicar {
    background: #fffaf5;
    border: 1px solid #e2cfc3;
    padding: 22px;
    border-radius: 12px;
    margin-bottom: 25px;
}

.publicar h2 {
    color: #74182b;
    font-family: Georgia, serif;
    margin-bottom: 12px;
}

.publicar input,
.publicar textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid #d8b19d;
    border-radius: 7px;
    margin-bottom: 10px;
    font-family: Arial;
}

.publicar textarea {
    resize: vertical;
}

.publicar button {
    font-weight: bold;
}

footer {
    background: #4b101c;
    color: #f1d8a2;
    text-align: center;
    padding: 25px;
    margin-top: 40px;
}

@media(max-width:500px) {
    nav a {
        margin: 0 5px;
        font-size: 11px;
    }

    .conteudo h2 {
        font-size: 21px;
    }

    .publicacao img {
        max-height: 320px;
    }
}
</style>
</head>

<body>

<header>
    <h1>Luz, Câmera, Brasil!!</h1>
    <p>Nosso cinema, nossas histórias e nossas opiniões.</p>
</header>

<nav>
    <a href="#inicio">INÍCIO</a>
    <a href="#publicacoes">PUBLICAÇÕES</a>
    <a href="#artistas">ARTISTAS</a>
    <a href="#novidade">PARTICIPE</a>
</nav>

<main>

<section class="apresentacao" id="inicio">
    <h2>Bem-vindos!</h2>
    <p>
        Um espaço para compartilhar opiniões, descobrir histórias,
        relembrar grandes produções e conversar sobre o cinema brasileiro.
        Afinal, cada filme deixa alguma coisa com a gente.
    </p>
</section>

<section class="publicar" id="novidade">
    <h2>Compartilhe sua opinião</h2>
    <input id="novoNome" placeholder="Seu nome">
    <input id="novoTitulo" placeholder="Título da publicação">
    <textarea id="novoTexto" rows="4" placeholder="O que você gostaria de compartilhar?"></textarea>
    <input id="novaImagem" placeholder="Link de uma imagem (opcional)">
    <button onclick="publicar()">Publicar</button>
</section>

<div id="publicacoes">

<!-- CIDADE DE DEUS -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">M</div>
        <div>
            <div class="nome">Mariana Oliveira</div>
            <div class="data">Cinema brasileiro · Hoje</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>Cidade de Deus merece todo o reconhecimento que recebeu.</h2>
        <p>
            É impressionante como esse filme consegue contar uma história
            tão intensa. A fotografia, a direção e a atuação são incríveis.
            Buscapé é um personagem que faz a gente refletir muito.
        </p>
    </div>

    <img src="https://i.postimg.cc/14M4fmfH/1ae500de416ddd7a14a8c646f443cc1e.jpg" alt="Cidade de Deus">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="legenda">
        <strong>Mariana Oliveira</strong> Um dos filmes brasileiros mais marcantes que já assisti.
    </div>

    <div class="comentarios">
        <div class="comentario"><strong>Pedro Lima</strong> A fotografia desse filme é simplesmente fantástica.</div>
        <div class="comentario"><strong>Clara Mendes</strong> E pensar que é uma produção brasileira!</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- CENTRAL DO BRASIL -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">L</div>
        <div>
            <div class="nome">Lucas Ferreira</div>
            <div class="data">Filmes que emocionam · Ontem</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>Central do Brasil é uma verdadeira obra de arte.</h2>
        <p>
            A relação entre Dora e Josué é uma das coisas mais bonitas
            do cinema nacional. É um filme sobre encontros, família,
            esperança e sobre encontrar seu lugar no mundo.
        </p>
    </div>

    <img src="https://i.postimg.cc/LhfKbNMw/e3108dc57842709267f3f29fdef21515.jpg" alt="Central do Brasil">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="legenda"><strong>Lucas Ferreira</strong> Fernanda Montenegro é gigantesca!</div>

    <div class="comentarios">
        <div class="comentario"><strong>Ana Beatriz</strong> Esse filme sempre me emociona.</div>
        <div class="comentario"><strong>Rafael</strong> Uma das melhores atuações do cinema brasileiro.</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- AUTO DA COMPADECIDA -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">J</div>
        <div>
            <div class="nome">João Pedro</div>
            <div class="data">Cinema nacional · Hoje</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>João Grilo e Chicó são patrimônio brasileiro!</h2>
        <p>
            O Auto da Compadecida é aquele filme que você pode assistir
            várias vezes e continuar rindo. A cultura nordestina,
            os diálogos e os personagens fazem dele algo especial.
        </p>
    </div>

    <img src="https://i.postimg.cc/njD5NcNx/23501cdda8cdba6a0a0bf3eaf0458c4f.jpg" alt="O Auto da Compadecida">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="legenda"><strong>João Pedro</strong> Chicó contando uma história é sempre um acontecimento.</div>

    <div class="comentarios">
        <div class="comentario"><strong>Maria Clara</strong> O melhor filme para assistir em família!</div>
        <div class="comentario"><strong>Felipe</strong> A representação do Nordeste é muito importante.</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- MINHA MÃE É UMA PEÇA -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">B</div>
        <div>
            <div class="nome">Beatriz Souza</div>
            <div class="data">Comédia brasileira · Hoje</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>Dona Hermínia nunca decepciona!</h2>
        <p>
            Minha Mãe é uma Peça consegue transformar situações
            comuns de família em momentos hilários. Paulo Gustavo
            deixou um legado enorme para a comédia brasileira.
        </p>
    </div>

    <img src="https://i.postimg.cc/YLjJ8zkX/5ee775e725404789585f83e17e6cadf2.jpg" alt="Minha Mãe é uma Peça">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="comentarios">
        <div class="comentario"><strong>Gabriel</strong> As falas dela são inesquecíveis.</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- TROPA DE ELITE -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">R</div>
        <div>
            <div class="nome">Rafael Costa</div>
            <div class="data">Cinema e sociedade · Ontem</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>Tropa de Elite ainda provoca muitas discussões.</h2>
        <p>
            É um filme que apresenta questões sociais complexas
            e desperta debates sobre segurança pública,
            violência e desigualdade.
        </p>
    </div>

    <img src="https://i.postimg.cc/PvNBKQTd/d03d53622f49db7ae45772d3c3e6c639.jpg" alt="Tropa de Elite">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="comentarios">
        <div class="comentario"><strong>Eduardo</strong> É um filme que faz pensar bastante.</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- TERROR -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">C</div>
        <div>
            <div class="nome">Camila Rocha</div>
            <div class="data">Terror nacional · 2 dias atrás</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>Precisamos falar mais sobre o terror brasileiro.</h2>
        <p>
            Zé do Caixão é uma das figuras mais reconhecidas
            do gênero no Brasil. À Meia-Noite Levarei Sua Alma
            é um marco da história do nosso cinema.
        </p>
    </div>

    <img src="https://i.postimg.cc/8F1XtmbN/8b852bf3132f6664ffba399faea17227.jpg" alt="À Meia-Noite Levarei Sua Alma">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="comentarios">
        <div class="comentario"><strong>André</strong> O cinema de terror brasileiro merece mais atenção.</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- DOIS FILHOS DE FRANCISCO -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">A</div>
        <div>
            <div class="nome">Amanda Ribeiro</div>
            <div class="data">Música e cinema · Hoje</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>Uma história que mostra a força de um sonho.</h2>
        <p>
            Dois Filhos de Francisco conta uma trajetória emocionante
            sobre família, persistência e música. É impossível
            não reconhecer a importância dessa história.
        </p>
    </div>

    <img src="https://i.postimg.cc/B8MYyPhD/266c931a310ceea8b5b98830763f227f.jpg" alt="Dois Filhos de Francisco">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="comentarios">
        <div class="comentario"><strong>Luiza</strong> A trilha sonora é maravilhosa!</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- PELÉ -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">D</div>
        <div>
            <div class="nome">Daniel Martins</div>
            <div class="data">Biografias · Ontem</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>O cinema também conta a história dos nossos ídolos.</h2>
        <p>
            Pelé: O Nascimento de uma Lenda apresenta parte
            da trajetória de um dos maiores nomes do futebol mundial.
            Uma história brasileira que atravessou fronteiras.
        </p>
    </div>

    <img src="https://i.postimg.cc/T58rHRXx/95df229ad525aba018452315a5d74a51.jpg" alt="Pelé: O Nascimento de uma Lenda">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="comentarios">
        <div class="comentario"><strong>Marcos</strong> Uma história importante para o esporte brasileiro.</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- HOMEM DO ANO -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">F</div>
        <div>
            <div class="nome">Fernanda Alves</div>
            <div class="data">Suspense nacional · 3 dias atrás</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>O Homem do Ano é uma produção que merece ser lembrada.</h2>
        <p>
            Gosto de como o filme apresenta as mudanças na vida
            de um homem comum e explora as consequências
            de suas escolhas.
        </p>
    </div>

    <img src="https://i.postimg.cc/6yXrr501/58cbce7cb592901d856ef962c552290d.jpg" alt="O Homem do Ano">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="comentarios">
        <div class="comentario"><strong>Caio</strong> Gosto muito dos suspenses brasileiros.</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- EDIFÍCIO MASTER -->
<article class="publicacao">
    <div class="usuario">
        <div class="avatar">I</div>
        <div>
            <div class="nome">Isabela Nunes</div>
            <div class="data">Documentários · Hoje</div>
        </div>
    </div>

    <div class="conteudo">
        <h2>Quantas histórias podem existir em um único prédio?</h2>
        <p>
            Edifício Master é interessante justamente por mostrar
            diferentes pessoas, experiências e perspectivas.
            Um documentário que transforma o cotidiano em cinema.
        </p>
    </div>

    <img src="https://i.postimg.cc/VJsXhG2G/759f3322a4dff6895d954f36a2ead5cc.jpg" alt="Edifício Master">

    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>

    <div class="comentarios">
        <div class="comentario"><strong>Pedro</strong> É incrível conhecer tantas vidas diferentes.</div>
    </div>

    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

</div>

<!-- ARTISTAS -->
<section class="apresentacao" id="artistas">
    <h2>Grandes nomes do nosso cinema</h2>
    <p>Artistas que marcaram gerações e ajudaram a construir nossa história.</p>
</section>

<article class="publicacao">
    <div class="usuario">
        <div class="avatar">G</div>
        <div>
            <div class="nome">Gustavo Almeida</div>
            <div class="data">História do cinema · Hoje</div>
        </div>
    </div>
    <div class="conteudo">
        <h2>Glauber Rocha mudou a história do cinema nacional.</h2>
        <p>
            Um dos grandes nomes do Cinema Novo, Glauber Rocha
            ajudou a construir uma linguagem cinematográfica
            própria, marcada por questões sociais e culturais.
        </p>
    </div>
    <img src="https://i.postimg.cc/vg5zy1hW/07a6d34a23019037da30a86f0f5f01d1.jpg" alt="Glauber Rocha">
    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>
    <div class="comentarios">
        <div class="comentario"><strong>Helena</strong> Precisamos valorizar mais esses artistas.</div>
    </div>
    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<article class="publicacao">
    <div class="usuario">
        <div class="avatar">M</div>
        <div>
            <div class="nome">Marina Carvalho</div>
            <div class="data">Atores brasileiros · Ontem</div>
        </div>
    </div>
    <div class="conteudo">
        <h2>Fernanda Montenegro é uma referência para a arte brasileira.</h2>
        <p>
            Sua carreira é marcada por atuações memoráveis.
            Sua indicação ao Oscar por Central do Brasil
            levou ainda mais atenção ao talento brasileiro.
        </p>
    </div>
    <img src="https://i.postimg.cc/14ckc4S8/7e00449849416f7254c1cf2a61df243f.jpg" alt="Fernanda Montenegro">
    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>
    <div class="comentarios">
        <div class="comentario"><strong>Bianca</strong> Uma atriz extraordinária.</div>
    </div>
    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<article class="publicacao">
    <div class="usuario">
        <div class="avatar">R</div>
        <div>
            <div class="nome">Renato Silva</div>
            <div class="data">Direção cinematográfica · Hoje</div>
        </div>
    </div>
    <div class="conteudo">
        <h2>Walter Salles e suas histórias brasileiras.</h2>
        <p>
            Diretor de Central do Brasil e de outras produções
            reconhecidas internacionalmente, Walter Salles
            é um dos nomes importantes do cinema contemporâneo.
        </p>
    </div>
    <img src="https://i.postimg.cc/RNSjP9Cg/e93e57b526a73cd69c9f66e8731b9d18.jpg" alt="Walter Salles">
    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>
    <div class="comentarios">
        <div class="comentario"><strong>Luana</strong> Gosto muito da sensibilidade dos filmes dele.</div>
    </div>
    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<!-- OSCAR -->
<section class="apresentacao">
    <h2>Brasil no Oscar</h2>
    <p>
        Algumas conquistas e indicações que levaram
        o cinema brasileiro para os olhos do mundo.
    </p>
</section>

<article class="publicacao">
    <div class="usuario">
        <div class="avatar">C</div>
        <div>
            <div class="nome">Carolina Mendes</div>
            <div class="data">Reconhecimento internacional · Hoje</div>
        </div>
    </div>
    <div class="conteudo">
        <h2>Central do Brasil e uma indicação inesquecível.</h2>
        <p>
            O filme foi indicado ao Oscar de Melhor Filme
            em Língua Estrangeira, enquanto Fernanda Montenegro
            recebeu indicação a Melhor Atriz.
            Um momento histórico para o Brasil.
        </p>
    </div>
    <img src="https://i.postimg.cc/LhfKbNMw/e3108dc57842709267f3f29fdef21515.jpg" alt="Central do Brasil">
    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>
    <div class="comentarios">
        <div class="comentario"><strong>Júlia</strong> Ela merecia muito esse prêmio!</div>
    </div>
    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<article class="publicacao">
    <div class="usuario">
        <div class="avatar">D</div>
        <div>
            <div class="nome">Diego Oliveira</div>
            <div class="data">Cinema internacional · Ontem</div>
        </div>
    </div>
    <div class="conteudo">
        <h2>Quatro indicações para Cidade de Deus!</h2>
        <p>
            Em 2004, Cidade de Deus recebeu quatro indicações
            ao Oscar. Uma conquista importante para uma produção
            brasileira que ganhou reconhecimento mundial.
        </p>
    </div>
    <img src="https://i.postimg.cc/14M4fmfH/1ae500de416ddd7a14a8c646f443cc1e.jpg" alt="Cidade de Deus">
    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>
    <div class="comentarios">
        <div class="comentario"><strong>Felipe</strong> Merecido demais!</div>
    </div>
    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<article class="publicacao">
    <div class="usuario">
        <div class="avatar">A</div>
        <div>
            <div class="nome">Alice Martins</div>
            <div class="data">Clássicos brasileiros · 2 dias atrás</div>
        </div>
    </div>
    <div class="conteudo">
        <h2>O Pagador de Promessas também fez história.</h2>
        <p>
            O longa brasileiro recebeu indicação ao Oscar
            de Melhor Filme em Língua Estrangeira em 1963.
            Um clássico que merece ser conhecido por novas gerações.
        </p>
    </div>
    <img src="https://i.postimg.cc/wytBRJZd/533a70b4266210d3f8e78db042e49128.jpg" alt="O Pagador de Promessas">
    <div class="acoes">
        <button onclick="curtir(this)">♡ Curtir</button>
        <span class="contador">0 curtidas</span>
    </div>
    <div class="comentarios">
        <div class="comentario"><strong>Mateus</strong> O cinema brasileiro tem uma história incrível.</div>
    </div>
    <div class="form-comentario">
        <input placeholder="Escreva um comentário...">
        <button onclick="comentar(this)">Enviar</button>
    </div>
</article>

<section class="apresentacao">
    <h2>Uma história que merece ser contada</h2>
    <p>
        Do Cinema Novo às produções atuais, o Brasil continua
        criando histórias que emocionam, provocam reflexões
        e representam nossa diversidade cultural.
    </p>
</section>

</main>

<footer>
    <p>©️ 2026 - Luz, Câmera, Brasil!!</p>
    <p>Um projeto de João Gabriel</p>
    <p>Cinema, cultura e história brasileira.</p>
</footer>

<script>
function curtir(botao) {
    const artigo = botao.closest(".publicacao");
    const contador = artigo.querySelector(".contador");

    let numero = Number(contador.dataset.numero || 0);

    numero = numero === 0 ? 1 : 0;

    contador.dataset.numero = numero;
    contador.textContent = numero + (numero === 1 ? " curtida" : " curtidas");

    botao.textContent = numero === 1 ? "♥️ Curtido" : "♡ Curtir";
}

function comentar(botao) {
    const formulario = botao.closest(".form-comentario");
    const campo = formulario.querySelector("input");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Escreva um comentário primeiro!");
        return;
    }

    const comentarios = formulario.previousElementSibling;

    const novoComentario = document.createElement("div");
    novoComentario.className = "comentario";

    const nome = document.createElement("strong");
    nome.textContent = "Visitante";

    const mensagem = document.createTextNode(" " + texto);

    novoComentario.appendChild(nome);
    novoComentario.appendChild(mensagem);

    comentarios.appendChild(novoComentario);

    campo.value = "";
}

function publicar() {
    const nome = document.getElementById("novoNome").value.trim();
    const titulo = document.getElementById("novoTitulo").value.trim();
    const texto = document.getElementById("novoTexto").value.trim();
    const imagem = document.getElementById("novaImagem").value.trim();

    if (!nome || !titulo || !texto) {
        alert("Preencha seu nome, título e texto!");
        return;
    }

    const artigo = document.createElement("article");
    artigo.className = "publicacao";

    const usuario = document.createElement("div");
    usuario.className = "usuario";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = nome.charAt(0).toUpperCase();

    const identificacao = document.createElement("div");

    const nomeElemento = document.createElement("div");
    nomeElemento.className = "nome";
    nomeElemento.textContent = nome;

    const data = document.createElement("div");
    data.className = "data";
    data.textContent = "Agora";

    identificacao.append(nomeElemento, data);
    usuario.append(avatar, identificacao);

    const conteudo = document.createElement("div");
    conteudo.className = "conteudo";

    const tituloElemento = document.createElement("h2");
    tituloElemento.textContent = titulo;

    const textoElemento = document.createElement("p");
    textoElemento.textContent = texto;

    conteudo.append(tituloElemento, textoElemento);
    artigo.append(usuario, conteudo);

    if (imagem) {
        try {
            const url = new URL(imagem);
            if (url.protocol === "https:" || url.protocol === "http:") {
                const img = document.createElement("img");
                img.src = url.href;
                img.alt = titulo;
                artigo.appendChild(img);
            }
        } catch (erro) {
            alert("O endereço da imagem não é válido. A publicação será feita sem imagem.");
        }
    }

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "♡ Curtir";
    botaoCurtir.onclick = function() {
        curtir(this);
    };

    const contador = document.createElement("span");
    contador.className = "contador";
    contador.textContent = "0 curtidas";

    acoes.append(botaoCurtir, contador);

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    const formulario = document.createElement("div");
    formulario.className = "form-comentario";

    const campo = document.createElement("input");
    campo.placeholder = "Escreva um comentário...";

    const enviar = document.createElement("button");
    enviar.textContent = "Enviar";
    enviar.onclick = function() {
        comentar(this);
    };

    formulario.append(campo, enviar);
    artigo.append(acoes, comentarios, formulario);

    document.getElementById("publicacoes").prepend(artigo);

    document.getElementById("novoNome").value = "";
    document.getElementById("novoTitulo").value = "";
    document.getElementById("novoTexto").value = "";
    document.getElementById("novaImagem").value = "";

    artigo.scrollIntoView({ behavior: "smooth" });
}
</script>

</body>
</html>