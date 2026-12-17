
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Disney Web</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #100d18;
    color: #f5edf7;
    font-family: Arial, sans-serif;
}

header {
    background: #1c1427;
    border-bottom: 1px solid #493052;
    padding: 18px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 10;
}

.logo {
    font-family: Georgia, serif;
    font-size: 25px;
    letter-spacing: 2px;
    color: #e5b9f2;
}

.logo span {
    color: #d9a94e;
}

header input {
    background: #30223b;
    border: 1px solid #674775;
    border-radius: 20px;
    padding: 10px 15px;
    color: white;
    outline: none;
    width: 220px;
}

.container {
    max-width: 650px;
    margin: 25px auto;
    padding: 0 15px;
}

/* STORIES */

.stories {
    display: flex;
    gap: 17px;
    overflow-x: auto;
    padding: 18px 12px;
    background: #1c1427;
    border: 1px solid #493052;
    border-radius: 12px;
    margin-bottom: 25px;
}

.story {
    min-width: 65px;
    text-align: center;
    font-size: 11px;
}

.story-circle {
    width: 62px;
    height: 62px;
    border-radius: 50%;
    padding: 3px;
    margin: 0 auto 7px;
    background: linear-gradient(45deg, #d9a94e, #a45dbb, #e6b7f0);
}

.story-circle img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 2px solid #1c1427;
    object-fit: cover;
}

/* PUBLICAÇÕES */

.post {
    background: #1c1427;
    border: 1px solid #493052;
    border-radius: 12px;
    margin-bottom: 25px;
    overflow: hidden;
}

.post-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 15px;
}

.avatar {
    width: 43px;
    height: 43px;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid #d9a94e;
    flex-shrink: 0;
    background: #493052;
}

.avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.username {
    font-weight: bold;
    font-size: 14px;
}

.universe {
    font-size: 11px;
    color: #bda8c5;
    margin-top: 4px;
}

/* ÚNICA PUBLICAÇÃO COM IMAGEM */

.percy-image {
    width: 100%;
    height: 330px;
    background:
        linear-gradient(rgba(8, 20, 35, .35), rgba(8, 15, 30, .85)),
        url("https://images.unsplash.com/photo-1518709268805-4e9042af9f23");
    background-size: cover;
    background-position: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 25px;
}

.percy-image h2 {
    font-family: Georgia, serif;
    font-size: 36px;
    letter-spacing: 3px;
    color: #ffffff;
    text-shadow: 2px 2px 8px #000;
}

.percy-image p {
    margin-top: 12px;
    font-size: 14px;
    letter-spacing: 3px;
    color: #d9eaff;
}

/* PUBLICAÇÕES SEM FOTOS */

.text-post {
    padding: 27px 22px;
    min-height: 125px;
    background: #24182f;
    font-family: Georgia, serif;
    font-size: 19px;
    line-height: 1.6;
    text-align: left;
}

.post-content {
    padding: 15px;
}

.actions {
    display: flex;
    align-items: center;
    gap: 18px;
    margin-bottom: 12px;
}

.like-btn {
    background: none;
    border: none;
    color: #f5edf7;
    font-size: 24px;
    cursor: pointer;
}

.like-btn.liked {
    color: #e45c80;
}

.comment-btn {
    background: none;
    border: none;
    color: #f5edf7;
    font-size: 21px;
    cursor: pointer;
}

.likes {
    font-size: 13px;
    margin-bottom: 9px;
    font-weight: bold;
}

.caption {
    font-size: 13px;
    line-height: 1.7;
    margin-bottom: 12px;
}

.caption strong {
    color: #e5b9f2;
}

.comments {
    border-top: 1px solid #493052;
    padding-top: 10px;
    margin-top: 10px;
}

.comment {
    font-size: 12px;
    line-height: 1.7;
    margin-bottom: 7px;
    color: #d8c9df;
}

.comment strong {
    color: #e5b9f2;
    margin-right: 5px;
}

.comment-form {
    display: flex;
    gap: 8px;
    margin-top: 12px;
}

.comment-form input {
    flex: 1;
    min-width: 0;
    background: #30223b;
    border: 1px solid #674775;
    padding: 10px;
    border-radius: 20px;
    color: white;
    outline: none;
}

.comment-form button {
    background: #80518e;
    border: none;
    color: white;
    padding: 9px 13px;
    border-radius: 20px;
    cursor: pointer;
}

.time {
    color: #9f8ca9;
    font-size: 10px;
    margin-top: 12px;
}

footer {
    text-align: center;
    padding: 30px;
    color: #9f8ca9;
    font-size: 11px;
}

@media(max-width: 500px) {
    header {
        padding: 15px;
        flex-direction: column;
        gap: 12px;
    }

    header input {
        width: 100%;
    }

    .percy-image {
        height: 270px;
    }

    .percy-image h2 {
        font-size: 29px;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">DISNEY <span>WEB</span></div>
    
</header>

<main class="container">

    <!-- STORIES -->

    <section class="stories">

        <div class="story">
            <div class="story-circle">
                <img src="https://i.postimg.cc/ZYx03tWm/9d17b3b7e40e30b638da3ca9a1eb4ae8.jpg" alt="Percy">
            </div>
            Percy
        </div>

        <div class="story">
            <div class="story-circle">
                <img src="https://i.postimg.cc/WzpKxvN8/8a858087064fe714f92b65caea1a4bac.jpg" alt="Mal">
            </div>
            Mal
        </div>

        <div class="story">
            <div class="story-circle">
                <img src="https://i.postimg.cc/43kXqmr2/a68a0171c3597d0a7503a81b266a903c.jpg" alt="Red">
            </div>
            Red
        </div>

        <div class="story">
            <div class="story-circle">
                <img src="https://i.postimg.cc/J02LqnNb/d0401db999bc6e82d6d776b21ad86fd5.jpg" alt="Chloe">
            </div>
            Chloe
        </div>

        <div class="story">
            <div class="story-circle">
                <img src="https://i.postimg.cc/FH8KmhBg/efee1faaf74b8af82850164407a408e3.jpg" alt="Addison">
            </div>
            Addison
        </div>

    </section>

    <section id="feed">

        <!-- PERCY -->

        <article class="post">

            <div class="post-header">
                <div class="avatar">
                    <img src="https://i.postimg.cc/ZYx03tWm/9d17b3b7e40e30b638da3ca9a1eb4ae8.jpg" alt="Percy">
                </div>

                <div>
                    <div class="username">percyjackson</div>
                    <div class="universe">Acampamento Meio-Sangue</div>
                </div>
            </div>

            <div class="percy-image">
                <h2>PERCY JACKSON</h2>
                <p>UMA NOVA TEMPORADA ESTÁ CHEGANDO</p>
            </div>

            <div class="post-content">

                <div class="actions">
                    <button class="like-btn" onclick="like(this)">♡</button>
                    <button class="comment-btn" onclick="focusComment(this)">◯</button>
                </div>

                <div class="likes">0 curtidas</div>

                <div class="caption">
                    <strong>percyjackson</strong>
                    Mais uma temporada, mais uma missão e,
                    provavelmente, mais problemas para resolver.
                    Quem está ansioso?
                    <br><br>
                    #PercyJackson #NovaTemporada
                </div>

                <div class="comments">
                    <div class="comment">
                        <strong>annabethchase</strong>
                        Você fala isso como se não arrumasse
                        confusão todos os dias.
                    </div>

                    <div class="comment">
                        <strong>percyjackson</strong>
                        Eu prefiro chamar de aventura.
                    </div>
                </div>

                <div class="comment-form">
                    <input type="text" placeholder="Adicione um comentário...">
                    <button onclick="addComment(this)">Publicar</button>
                </div>

                <div class="time">HÁ 2 HORAS</div>

            </div>
        </article>

        <!-- MAL -->

        <article class="post">

            <div class="post-header">
                <div class="avatar">
                    <img src="https://i.postimg.cc/WzpKxvN8/8a858087064fe714f92b65caea1a4bac.jpg" alt="Mal">
                </div>

                <div>
                    <div class="username">mal</div>
                    <div class="universe">Auradon</div>
                </div>
            </div>

            <div class="text-post">
                Engraçado como algumas pessoas falam tanto
                sobre lealdade, mas esquecem o significado
                dela quando aparece uma oportunidade.
            </div>

            <div class="post-content">

                <div class="actions">
                    <button class="like-btn" onclick="like(this)">♡</button>
                    <button class="comment-btn" onclick="focusComment(this)">◯</button>
                </div>

                <div class="likes">0 curtidas</div>

                <div class="caption">
                    <strong>mal</strong>
                    Não vou citar nomes. Quem sabe, sabe.
                    <br><br>
                    #Auradon #Lealdade
                </div>

                <div class="comments">
                    <div class="comment">
                        <strong>red</strong>
                        Tem certeza de que não quer citar nomes?
                    </div>

                    <div class="comment">
                        <strong>mal</strong>
                        Tenho. Mas parece que alguém se identificou.
                    </div>

                    <div class="comment">
                        <strong>chloe</strong>
                        Vocês duas poderiam resolver isso em particular.
                    </div>
                </div>

                <div class="comment-form">
                    <input type="text" placeholder="Adicione um comentário...">
                    <button onclick="addComment(this)">Publicar</button>
                </div>

                <div class="time">HÁ 1 HORA</div>

            </div>
        </article>

        <!-- RED -->

        <article class="post">

            <div class="post-header">
                <div class="avatar">
                    <img src="https://i.postimg.cc/43kXqmr2/a68a0171c3597d0a7503a81b266a903c.jpg" alt="Red">
                </div>

                <div>
                    <div class="username">red</div>
                    <div class="universe">País das Maravilhas</div>
                </div>
            </div>

            <div class="text-post">
                Não sou vilã. Só não sou boba.
                E definitivamente não vou ficar quieta
                enquanto inventam histórias sobre mim.
            </div>

            <div class="post-content">

                <div class="actions">
                    <button class="like-btn" onclick="like(this)">♡</button>
                    <button class="comment-btn" onclick="focusComment(this)">◯</button>
                </div>

                <div class="likes">0 curtidas</div>

                <div class="caption">
                    <strong>red</strong>
                    Antes de acreditarem em qualquer história,
                    talvez fosse interessante ouvir os dois lados.
                    <br><br>
                    #Wonderland #MinhaVersão
                </div>

                <div class="comments">
                    <div class="comment">
                        <strong>mal</strong>
                        Interessante. Agora você quer falar sobre versões?
                    </div>

                    <div class="comment">
                        <strong>red</strong>
                        Sempre quis. Você que não estava preparada.
                    </div>

                    <div class="comment">
                        <strong>zed</strong>
                        Eu entrei aqui só para ver as novidades
                        e já me arrependi.
                    </div>
                </div>

                <div class="comment-form">
                    <input type="text" placeholder="Adicione um comentário...">
                    <button onclick="addComment(this)">Publicar</button>
                </div>

                <div class="time">HÁ 45 MINUTOS</div>

            </div>
        </article>

        <!-- CHLOE -->

        <article class="post">

            <div class="post-header">
                <div class="avatar">
                    <img src="https://i.postimg.cc/J02LqnNb/d0401db999bc6e82d6d776b21ad86fd5.jpg" alt="Chloe">
                </div>

                <div>
                    <div class="username">chloe</div>
                    <div class="universe">Auradon</div>
                </div>
            </div>

            <div class="text-post">
                Eu fiquei em silêncio porque achei que
                não precisava transformar tudo em um espetáculo.
                Mas algumas pessoas estão confundindo silêncio
                com culpa.
            </div>

            <div class="post-content">

                <div class="actions">
                    <button class="like-btn" onclick="like(this)">♡</button>
                    <button class="comment-btn" onclick="focusComment(this)">◯</button>
                </div>

                <div class="likes">0 curtidas</div>

                <div class="caption">
                    <strong>chloe</strong>
                    Só queria deixar algumas coisas bem claras.
                    <br><br>
                    #Auradon #ChegaDeConfusão
                </div>

                <div class="comments">
                    <div class="comment">
                        <strong>red</strong>
                        Finalmente resolveu aparecer.
                    </div>

                    <div class="comment">
                        <strong>chloe</strong>
                        Eu nunca desapareci.
                    </div>

                    <div class="comment">
                        <strong>malakai</strong>
                        Acho que essa conversa já passou dos limites.
                    </div>

                    <div class="comment">
                        <strong>mal</strong>
                        Você é a última pessoa que deveria comentar.
                    </div>
                </div>

                <div class="comment-form">
                    <input type="text" placeholder="Adicione um comentário...">
                    <button onclick="addComment(this)">Publicar</button>
                </div>

                <div class="time">HÁ 30 MINUTOS</div>

            </div>
        </article>

        <!-- ADDISON -->

        <article class="post">

            <div class="post-header">
                <div class="avatar">
                    <img src="https://i.postimg.cc/FH8KmhBg/efee1faaf74b8af82850164407a408e3.jpg" alt="Addison">
                </div>

                <div>
                    <div class="username">addison</div>
                    <div class="universe">Seabrook</div>
                </div>
            </div>

            <div class="text-post">
                Eu só queria um dia tranquilo.
                É pedir demais?
            </div>

            <div class="post-content">

                <div class="actions">
                    <button class="like-btn" onclick="like(this)">♡</button>
                    <button class="comment-btn" onclick="focusComment(this)">◯</button>
                </div>

                <div class="likes">0 curtidas</div>

                <div class="caption">
                    <strong>addison</strong>
                    Abro o aplicativo e parece que estou
                    acompanhando uma novela. Alguém me atualiza?
                    <br><br>
                    #Seabrook #SóObservando
                </div>

                <div class="comments">
                    <div class="comment">
                        <strong>zed</strong>
                        Não pergunta. É melhor continuar sem saber.
                    </div>

                    <div class="comment">
                        <strong>addison</strong>
                        Agora fiquei curiosa.
                    </div>

                    <div class="comment">
                        <strong>percyjackson</strong>
                        Pelo menos vocês têm problemas
                        que não envolvem monstros.
                    </div>
                </div>

                <div class="comment-form">
                    <input type="text" placeholder="Adicione um comentário...">
                    <button onclick="addComment(this)">Publicar</button>
                </div>

                <div class="time">HÁ 15 MINUTOS</div>

            </div>
        </article>

    </section>

</main>

<footer>
    DISNEY WEB — TODOS OS UNIVERSOS, UM SÓ FEED.
</footer>

<script>

function like(button) {
    const post = button.closest(".post");
    const count = post.querySelector(".likes");

    if (button.classList.contains("liked")) {
        button.classList.remove("liked");
        button.innerHTML = "♡";
        count.textContent = "0 curtidas";
    } else {
        button.classList.add("liked");
        button.innerHTML = "♥";
        count.textContent = "1 curtida";
    }
}

function focusComment(button) {
    const post = button.closest(".post");
    post.querySelector(".comment-form input").focus();
}

function addComment(button) {
    const form = button.parentElement;
    const input = form.querySelector("input");
    const text = input.value.trim();

    if (text === "") {
        return;
    }

    const comments = form.previousElementSibling;
    const newComment = document.createElement("div");

    newComment.className = "comment";

    const username = document.createElement("strong");
    username.textContent = "você";

    newComment.appendChild(username);
    newComment.appendChild(document.createTextNode(" " + text));

    comments.appendChild(newComment);

    input.value = "";
}

document.getElementById("search").addEventListener("input", function() {
    const search = this.value.toLowerCase();
    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {
        const content = post.textContent.toLowerCase();
        post.style.display = content.includes(search) ? "block" : "none";
    });
});

</script>

</body>
</html>