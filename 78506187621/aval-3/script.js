<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CINEFEED</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --fundo: #f4eee8;
    --vinho: #651525;
    --vinho-escuro: #4b101c;
    --dourado: #d39b35;
    --creme: #f3dca9;
    --cartao: #fffaf5;
    --borda: #e2cfc3;
    --texto: #30171b;
}

body {
    background: var(--fundo);
    color: var(--texto);
    font-family: Arial, sans-serif;
}

header {
    background: var(--cartao);
    border-bottom: 1px solid var(--borda);
    padding: 16px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 10;
}

.logo {
    font-family: Georgia, serif;
    font-size: 29px;
    font-weight: bold;
    color: var(--vinho);
    letter-spacing: 2px;
}

.logo span {
    color: var(--dourado);
}

.search {
    background: var(--fundo);
    border: 1px solid var(--borda);
    border-radius: 20px;
    padding: 10px 16px;
    width: 230px;
    outline: none;
}

.header-menu {
    display: flex;
    gap: 20px;
    font-size: 14px;
    font-weight: bold;
    color: var(--vinho);
}

.header-menu a {
    text-decoration: none;
    color: inherit;
}

main {
    max-width: 1050px;
    margin: 30px auto;
    padding: 0 15px;
    display: grid;
    grid-template-columns: minmax(0, 650px) 280px;
    gap: 25px;
    align-items: start;
}

.stories {
    background: var(--cartao);
    border: 1px solid var(--borda);
    border-radius: 12px;
    padding: 20px;
    display: flex;
    gap: 18px;
    overflow-x: auto;
    margin-bottom: 22px;
}

.story {
    min-width: 72px;
    text-align: center;
    font-size: 12px;
    color: var(--vinho);
}

.story img {
    width: 65px;
    height: 65px;
    object-fit: cover;
    border-radius: 50%;
    padding: 3px;
    border: 2px solid var(--dourado);
    margin-bottom: 7px;
}

.post {
    background: var(--cartao);
    border: 1px solid var(--borda);
    border-radius: 12px;
    margin-bottom: 24px;
    overflow: hidden;
}

.post-header {
    padding: 15px;
    display: flex;
    align-items: center;
    gap: 12px;
}

.avatar {
    width: 43px;
    height: 43px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--dourado);
}

.user-info strong {
    color: var(--vinho);
    font-size: 14px;
}

.user-info small {
    display: block;
    color: #987c75;
    font-size: 11px;
    margin-top: 4px;
}

.post-content {
    padding: 0 16px 14px;
}

.post-content h3 {
    font-family: Georgia, serif;
    color: var(--vinho);
    font-size: 19px;
    margin-bottom: 9px;
}

.post-content p {
    font-size: 14px;
    line-height: 1.6;
    color: #563b3c;
}

.post-image {
    width: 100%;
    max-height: 450px;
    object-fit: cover;
    display: block;
    background: #eaded4;
}

.post-actions {
    padding: 13px 16px 5px;
    display: flex;
    gap: 18px;
}

.action-button {
    border: none;
    background: transparent;
    color: var(--vinho);
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
}

.action-button:hover {
    color: var(--dourado);
}

.like-count {
    padding: 5px 16px;
    font-size: 13px;
    font-weight: bold;
    color: var(--vinho);
}

.caption {
    padding: 4px 16px 12px;
    font-size: 13px;
    color: #563b3c;
}

.comments {
    border-top: 1px solid var(--borda);
    padding: 12px 16px;
}

.comment {
    font-size: 12px;
    margin-bottom: 9px;
    line-height: 1.5;
}

.comment strong {
    color: var(--vinho);
    margin-right: 4px;
}

.comment-form {
    display: flex;
    gap: 8px;
    margin-top: 12px;
}

.comment-form input {
    flex: 1;
    min-width: 0;
    border: none;
    background: var(--fundo);
    padding: 10px;
    border-radius: 8px;
    outline: none;
    font-size: 12px;
}

.comment-form button {
    border: none;
    background: var(--vinho);
    color: white;
    border-radius: 8px;
    padding: 0 12px;
    cursor: pointer;
}

.sidebar {
    position: sticky;
    top: 90px;
}

.profile-card,
.side-card {
    background: var(--cartao);
    border: 1px solid var(--borda);
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 18px;
}

.profile-card {
    text-align: center;
}

.profile-card img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 50%;
    border: 3px solid var(--dourado);
    margin-bottom: 10px;
}

.profile-card h3 {
    font-family: Georgia, serif;
    color: var(--vinho);
}

.profile-card p {
    font-size: 12px;
    color: #806c68;
    margin-top: 7px;
    line-height: 1.5;
}

.side-card h3 {
    color: var(--vinho);
    font-family: Georgia, serif;
    font-size: 17px;
    margin-bottom: 15px;
}

.suggestion {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
    font-size: 12px;
}

.suggestion img {
    width: 38px;
    height: 38px;
    object-fit: cover;
    border-radius: 50%;
}

.suggestion strong {
    color: var(--vinho);
}

.suggestion small {
    display: block;
    color: #987c75;
    margin-top: 3px;
}

footer {
    text-align: center;
    padding: 25px;
    color: #987c75;
    font-size: 12px;
}

@media(max-width: 800px) {
    main {
        display: block;
        max-width: 600px;
    }

    .sidebar {
        display: none;
    }

    header {
        padding: 14px;
    }

    .search {
        display: none;
    }

    .header-menu {
        gap: 12px;
        font-size: 12px;
    }

    .logo {
        font-size: 23px;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">CINE<span>FEED</span></div>

    <input class="search" type="text" placeholder="Pesquisar no cinema...">

    <nav class="header-menu">
        <a href="#">Início</a>
        <a href="#feed">Feed</a>
        <a href="#sobre">Sobre</a>
    </nav>
</header>

<main>

<section id="feed">

    <div class="stories">
        <div class="story">
            <img src="https://i.postimg.cc/14M4fmfH/1ae500de416ddd7a14a8c646f443cc1e.jpg">
            <span>Cidade de Deus</span>
        </div>

        <div class="story">
            <img src="https://i.postimg.cc/LhfKbNMw/e3108dc57842709267f3f29fdef21515.jpg">
            <span>Central do Brasil</span>
        </div>

        <div class="story">
            <img src="https://i.postimg.cc/njD5NcNx/23501cdda8cdba6a0a0bf3eaf0458c4f.jpg">
            <span>Auto da Compadecida</span>
        </div>

        <div class="story">
            <img src="https://i.postimg.cc/YLjJ8zkX/5ee775e725404789585f83e17e6cadf2.jpg">
            <span>Dona Hermínia</span>
        </div>

        <div class="story">
            <img src="https://i.postimg.cc/8F1XtmbN/8b852bf3132f6664ffba399faea17227.jpg">
            <span>Terror nacional</span>
        </div>

        <div class="story">
            <img src="https://i.postimg.cc/wytBRJZd/533a70b4266210d3f8e78db042e49128.jpg">
            <span>Clássicos</span>
        </div>
    </div>

    <div id="posts"></div>

</section>

<aside class="sidebar">

    <div class="profile-card">
        <img src="https://i.postimg.cc/14M4fmfH/1ae500de416ddd7a14a8c646f443cc1e.jpg">
        <h3>CINEFEED</h3>
        <p>Um espaço para quem ama histórias, personagens e o cinema brasileiro.</p>
    </div>

    <div class="side-card">
        <h3>Perfis em destaque</h3>

        <div class="suggestion">
            <img src="https://i.postimg.cc/LhfKbNMw/e3108dc57842709267f3f29fdef21515.jpg">
            <div><strong>Central do Brasil</strong><small>Filmes emocionantes</small></div>
        </div>

        <div class="suggestion">
            <img src="https://i.postimg.cc/njD5NcNx/23501cdda8cdba6a0a0bf3eaf0458c4f.jpg">
            <div><strong>O Auto da Compadecida</strong><small>Cinema nordestino</small></div>
        </div>

        <div class="suggestion">
            <img src="https://i.postimg.cc/8F1XtmbN/8b852bf3132f6664ffba399faea17227.jpg">
            <div><strong>Zé do Caixão</strong><small>Terror brasileiro</small></div>
        </div>
    </div>

    <div class="side-card" id="sobre">
        <h3>Sobre o CINEFEED</h3>
        <p style="font-size:13px;line-height:1.6;color:#563b3c;">
            Um feed dedicado às produções brasileiras, aos grandes artistas,
            aos clássicos e às histórias que marcaram nosso cinema.
        </p>
    </div>

</aside>

</main>

<footer>
    CINEFEED · Celebrando as histórias do cinema brasileiro.
</footer>

<script>

const publicacoes = [

{
nome:"Mariana Oliveira",
categoria:"Cinema brasileiro · Hoje",
titulo:"Cidade de Deus merece todo o reconhecimento que recebeu.",
texto:"É impressionante como esse filme consegue contar uma história tão intensa. A fotografia, a direção e a atuação são incríveis. Buscapé é um personagem que faz a gente refletir muito.",
imagem:"https://i.postimg.cc/14M4fmfH/1ae500de416ddd7a14a8c646f443cc1e.jpg",
legenda:"Um dos filmes brasileiros mais marcantes que já assisti.",
comentarios:[
["Pedro Lima","A fotografia desse filme é simplesmente fantástica."],
["Clara Mendes","E pensar que é uma produção brasileira!"]
]
},

{
nome:"Lucas Ferreira",
categoria:"Filmes que emocionam · Ontem",
titulo:"Central do Brasil é uma verdadeira obra de arte.",
texto:"A relação entre Dora e Josué é uma das coisas mais bonitas do cinema nacional. É um filme sobre encontros, família, esperança e sobre encontrar seu lugar no mundo.",
imagem:"https://i.postimg.cc/LhfKbNMw/e3108dc57842709267f3f29fdef21515.jpg",
legenda:"Fernanda Montenegro é gigantesca!",
comentarios:[
["Ana Beatriz","Esse filme sempre me emociona."],
["Rafael","Uma das melhores atuações do cinema brasileiro."]
]
},

{
nome:"João Pedro",
categoria:"Cinema nacional · Hoje",
titulo:"João Grilo e Chicó são patrimônio brasileiro!",
texto:"O Auto da Compadecida é aquele filme que você pode assistir várias vezes e continuar rindo. A cultura nordestina, os diálogos e os personagens fazem dele algo especial.",
imagem:"https://i.postimg.cc/njD5NcNx/23501cdda8cdba6a0a0bf3eaf0458c4f.jpg",
legenda:"Chicó contando uma história é sempre um acontecimento.",
comentarios:[
["Maria Clara","O melhor filme para assistir em família!"],
["Felipe","A representação do Nordeste é muito importante."]
]
},

{
nome:"Beatriz Souza",
categoria:"Comédia brasileira · Hoje",
titulo:"Dona Hermínia nunca decepciona!",
texto:"Minha Mãe é uma Peça consegue transformar situações comuns de família em momentos hilários. Paulo Gustavo deixou um legado enorme para a comédia brasileira.",
imagem:"https://i.postimg.cc/YLjJ8zkX/5ee775e725404789585f83e17e6cadf2.jpg",
legenda:"",
comentarios:[
["Gabriel","As falas dela são inesquecíveis."]
]
},

{
nome:"Rafael Costa",
categoria:"Cinema e sociedade · Ontem",
titulo:"Tropa de Elite ainda provoca muitas discussões.",
texto:"É um filme que apresenta questões sociais complexas e desperta debates sobre segurança pública, violência e desigualdade.",
imagem:"https://i.postimg.cc/PvNBKQTd/d03d53622f49db7ae45772d3c3e6c639.jpg",
legenda:"",
comentarios:[
["Eduardo","É um filme que faz pensar bastante."]
]
},

{
nome:"Camila Rocha",
categoria:"Terror nacional · 2 dias atrás",
titulo:"Precisamos falar mais sobre o terror brasileiro.",
texto:"Zé do Caixão é uma das figuras mais reconhecidas do gênero no Brasil. À Meia-Noite Levarei Sua Alma é um marco da história do nosso cinema.",
imagem:"https://i.postimg.cc/8F1XtmbN/8b852bf3132f6664ffba399faea17227.jpg",
legenda:"",
comentarios:[
["André","O cinema de terror brasileiro merece mais atenção."]
]
},

{
nome:"Amanda Ribeiro",
categoria:"Música e cinema · Hoje",
titulo:"Uma história que mostra a força de um sonho.",
texto:"Dois Filhos de Francisco conta uma trajetória emocionante sobre família, persistência e música. É impossível não reconhecer a importância dessa história.",
imagem:"https://i.postimg.cc/B8MYyPhD/266c931a310ceea8b5b98830763f227f.jpg",
legenda:"",
comentarios:[
["Luiza","A trilha sonora é maravilhosa!"]
]
},

{
nome:"Daniel Martins",
categoria:"Biografias · Ontem",
titulo:"O cinema também conta a história dos nossos ídolos.",
texto:"Pelé: O Nascimento de uma Lenda apresenta parte da trajetória de um dos maiores nomes do futebol mundial. Uma história brasileira que atravessou fronteiras.",
imagem:"https://i.postimg.cc/T58rHRXx/95df229ad525aba018452315a5d74a51.jpg",
legenda:"",
comentarios:[
["Marcos","Uma história importante para o esporte brasileiro."]
]
},

{
nome:"Fernanda Alves",
categoria:"Suspense nacional · 3 dias atrás",
titulo:"O Homem do Ano é uma produção que merece ser lembrada.",
texto:"Gosto de como o filme apresenta as mudanças na vida de um homem comum e explora as consequências de suas escolhas.",
imagem:"https://i.postimg.cc/6yXrr501/58cbce7cb592901d856ef962c552290d.jpg",
legenda:"",
comentarios:[
["Caio","Gosto muito dos suspenses brasileiros."]
]
},

{
nome:"Isabela Nunes",
categoria:"Documentários · Hoje",
titulo:"Quantas histórias podem existir em um único prédio?",
texto:"Edifício Master é interessante justamente por mostrar diferentes pessoas, experiências e perspectivas. Um documentário que transforma o cotidiano em cinema.",
imagem:"https://i.postimg.cc/VJsXhG2G/759f3322a4dff6895d954f36a2ead5cc.jpg",
legenda:"",
comentarios:[
["Pedro","É incrível conhecer tantas vidas diferentes."]
]
},

{
nome:"Gustavo Almeida",
categoria:"História do cinema · Hoje",
titulo:"Glauber Rocha mudou a história do cinema nacional.",
texto:"Um dos grandes nomes do Cinema Novo, Glauber Rocha ajudou a construir uma linguagem cinematográfica própria, marcada por questões sociais e culturais.",
imagem:"https://i.postimg.cc/vg5zy1hW/07a6d34a23019037da30a86f0f5f01d1.jpg",
legenda:"",
comentarios:[
["Helena","Precisamos valorizar mais esses artistas."]
]
},

{
nome:"Marina Carvalho",
categoria:"Atores brasileiros · Ontem",
titulo:"Fernanda Montenegro é uma referência para a arte brasileira.",
texto:"Sua carreira é marcada por atuações memoráveis. Sua indicação ao Oscar por Central do Brasil levou ainda mais atenção ao talento brasileiro.",
imagem:"https://i.postimg.cc/14ckc4S8/7e00449849416f7254c1cf2a61df243f.jpg",
legenda:"",
comentarios:[
["Bianca","Uma atriz extraordinária."]
]
},

{
nome:"Renato Silva",
categoria:"Direção cinematográfica · Hoje",
titulo:"Walter Salles e suas histórias brasileiras.",
texto:"Diretor de Central do Brasil e de outras produções reconhecidas internacionalmente, Walter Salles é um dos nomes importantes do cinema contemporâneo.",
imagem:"https://i.postimg.cc/RNSjP9Cg/e93e57b526a73cd69c9f66e8731b9d18.jpg",
legenda:"",
comentarios:[
["Luana","Gosto muito da sensibilidade dos filmes dele."]
]
},

{
nome:"Carolina Mendes",
categoria:"Reconhecimento internacional · Hoje",
titulo:"Central do Brasil e uma indicação inesquecível.",
texto:"O filme foi indicado ao Oscar de Melhor Filme em Língua Estrangeira, enquanto Fernanda Montenegro recebeu indicação a Melhor Atriz. Um momento histórico para o Brasil.",
imagem:"https://i.postimg.cc/LhfKbNMw/e3108dc57842709267f3f29fdef21515.jpg",
legenda:"",
comentarios:[
["Júlia","Ela merecia muito esse prêmio!"]
]
},

{
nome:"Diego Oliveira",
categoria:"Cinema internacional · Ontem",
titulo:"Quatro indicações para Cidade de Deus!",
texto:"Em 2004, Cidade de Deus recebeu quatro indicações ao Oscar. Uma conquista importante para uma produção brasileira que ganhou reconhecimento mundial.",
imagem:"https://i.postimg.cc/14M4fmfH/1ae500de416ddd7a14a8c646f443cc1e.jpg",
legenda:"",
comentarios:[
["Felipe","Merecido demais!"]
]
},

{
nome:"Alice Martins",
categoria:"Clássicos brasileiros · 2 dias atrás",
titulo:"O Pagador de Promessas também fez história.",
texto:"O longa brasileiro recebeu indicação ao Oscar de Melhor Filme em Língua Estrangeira em 1963. Um clássico que merece ser conhecido por novas gerações.",
imagem:"https://i.postimg.cc/wytBRJZd/533a70b4266210d3f8e78db042e49128.jpg",
legenda:"",
comentarios:[
["Mateus","O cinema brasileiro tem uma história incrível."]
]
}

];

const posts = document.getElementById("posts");

publicacoes.forEach((post, index) => {

    const comentariosHTML = post.comentarios.map(comentario => `
        <div class="comment">
            <strong>${comentario[0]}</strong>${comentario[1]}
        </div>
    `).join("");

    const artigo = document.createElement("article");
    artigo.className = "post";

    artigo.innerHTML = `
        <div class="post-header">
            <img class="avatar" src="${post.imagem}">
            <div class="user-info">
                <strong>${post.nome}</strong>
                <small>${post.categoria}</small>
            </div>
        </div>

        <div class="post-content">
            <h3>${post.titulo}</h3>
            <p>${post.texto}</p>
        </div>

        <img class="post-image" src="${post.imagem}" alt="${post.titulo}">

        <div class="post-actions">
            <button class="action-button like-button">♡ Curtir</button>
            <button class="action-button comment-button">Comentar</button>
        </div>

        <div class="like-count">0 curtidas</div>

        ${post.legenda ? `<div class="caption"><strong>${post.nome}</strong> ${post.legenda}</div>` : ""}

        <div class="comments">
            <div class="comments-list">${comentariosHTML}</div>

            <div class="comment-form">
                <input type="text" placeholder="Adicione um comentário..." class="comment-input">
                <button class="send-comment">Publicar</button>
            </div>
        </div>
    `;

    posts.appendChild(artigo);

    let curtido = false;
    const botaoCurtir = artigo.querySelector(".like-button");
    const contador = artigo.querySelector(".like-count");

    botaoCurtir.addEventListener("click", () => {
        curtido = !curtido;

        botaoCurtir.textContent = curtido ? "♥ Curtido" : "♡ Curtir";
        botaoCurtir.style.color = curtido ? "#a51f3b" : "#651525";
        contador.textContent = curtido ? "1 curtida" : "0 curtidas";
    });

    const input = artigo.querySelector(".comment-input");
    const enviar = artigo.querySelector(".send-comment");
    const lista = artigo.querySelector(".comments-list");

    function adicionarComentario() {
        const texto = input.value.trim();

        if (texto === "") return;

        const novoComentario = document.createElement("div");
        novoComentario.className = "comment";

        const nome = document.createElement("strong");
        nome.textContent = "Você";

        novoComentario.appendChild(nome);
        novoComentario.appendChild(document.createTextNode(texto));

        lista.appendChild(novoComentario);
        input.value = "";
    }

    enviar.addEventListener("click", adicionarComentario);

    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            adicionarComentario();
        }
    });

    artigo.querySelector(".comment-button").addEventListener("click", () => {
        input.focus();
    });

});

</script>

</body>
</html>