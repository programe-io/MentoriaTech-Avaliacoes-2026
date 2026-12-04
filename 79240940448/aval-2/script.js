
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Meu Feed</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #111;
    color: white;
    font-family: Arial, sans-serif;
    display: flex;
    justify-content: center;
    padding: 35px 15px;
}

.feed {
    width: 100%;
    max-width: 470px;
}

.post {
    background: #1c1c1c;
    border: 1px solid #333;
    border-radius: 14px;
    overflow: hidden;
}

.post-header {
    display: flex;
    align-items: center;
    padding: 14px;
    gap: 11px;
}

.avatar {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: linear-gradient(135deg, #9b5cff, #e34cba);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 19px;
}

.user-info strong {
    display: block;
    font-size: 14px;
}

.user-info span {
    color: #999;
    font-size: 12px;
}

.more {
    margin-left: auto;
    background: none;
    border: none;
    color: white;
    font-size: 25px;
    cursor: pointer;
}

.post-image {
    width: 100%;
    display: block;
    object-fit: cover;
}

.actions {
    display: flex;
    align-items: center;
    padding: 12px 14px 5px;
    gap: 16px;
}

.actions button {
    border: none;
    background: none;
    color: white;
    font-size: 27px;
    cursor: pointer;
}

.actions .save {
    margin-left: auto;
}

.liked {
    color: #ff3d75 !important;
}

.post-content {
    padding: 5px 14px 15px;
}

.likes {
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 9px;
}

.caption {
    font-size: 14px;
    line-height: 1.5;
}

.caption strong {
    margin-right: 5px;
}

.comments {
    color: #888;
    font-size: 13px;
    margin-top: 9px;
}

.date {
    color: #777;
    font-size: 10px;
    margin-top: 12px;
}

.comment-box {
    display: flex;
    border-top: 1px solid #333;
    padding: 12px;
    gap: 10px;
}

.comment-box input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: white;
}

.comment-box button {
    background: none;
    border: none;
    color: #b47aff;
    font-weight: bold;
    cursor: pointer;
}
</style>
</head>

<body>

<div class="feed">
    <article class="post">

        <div class="post-header">
            <div class="avatar">R</div>

            <div class="user-info">
                <strong>raphael</strong>
                <span>Publicado agora</span>
            </div>

            <button class="more">···</button>
        </div>

        <img
            class="post-image"
            src="COLE_AQUI_O_LINK_DIRETO_DA_IMAGEM"
            alt="Kimetsu no Yaiba"
        >

        <div class="actions">
            <button onclick="curtir(this)">♡</button>
            <button onclick="document.querySelector('#comment').focus()">♧</button>
            <button onclick="compartilhar()">➤</button>
            <button class="save" onclick="salvar(this)">♧</button>
        </div>

        <div class="post-content">
            <div class="likes" id="likes">0 curtidas</div>

            <div class="caption">
                <strong>raphael</strong>
                kimetsuuuuuuuuu!! 💜🔥
            </div>

            <div class="comments" id="comments">
                Seja o primeiro a comentar!
            </div>

            <div class="date">HÁ POUCOS SEGUNDOS</div>
        </div>

        <div class="comment-box">
            <input id="comment" placeholder="Adicione um comentário...">
            <button onclick="comentar()">Publicar</button>
        </div>

    </article>
</div>

<script>
let curtidas = 0;

function curtir(botao) {
    botao.classList.toggle("liked");

    if (botao.classList.contains("liked")) {
        curtidas++;
        botao.innerHTML = "♥";
    } else {
        curtidas--;
        botao.innerHTML = "♡";
    }

    document.getElementById("likes").textContent =
        curtidas + (curtidas === 1 ? " curtida" : " curtidas");
}

function salvar(botao) {
    botao.classList.toggle("liked");
    botao.innerHTML = botao.classList.contains("liked") ? "▣" : "♧";
}

function comentar() {
    const input = document.getElementById("comment");

    if (!input.value.trim()) return;

    document.getElementById("comments").textContent =
        "raphael: " + input.value;

    input.value = "";
}

function compartilhar() {
    if (navigator.share) {
        navigator.share({
            title: "Kimetsu no Yaiba",
            text: "kimetsuuuuuuuuu!! 💜🔥"
        });
    } else {
        alert("Compartilhamento não disponível neste navegador.");
    }
}
</script>

</body>
</html>
