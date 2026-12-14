
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Instagram Clone</title>
    <link rel="stylesheet"
          href="{{ url_for('static', filename='style.css') }}">
</head>
<body>

<header>
    <h1>Instagram</h1>
    <input type="text" placeholder="Pesquisar">
</header>

<div class="container">

    <main>
        {% for post in posts %}
        <article class="post">

            <h3>@{{ post.usuario }}</h3>

            <img src="{{ post.foto }}" alt="Foto da publicação">

            <div class="acoes">
                <a href="{{ url_for('curtir', id=loop.index0) }}">
                    ❤️ Curtir
                </a>
                <button>💬 Comentar</button>
                <button>📤 Compartilhar</button>
                <button>🔖 Salvar</button>
            </div>

            <p><strong>{{ post.curtidas }}</strong> curtidas</p>

            <p>{{ post.legenda }}</p>

        </article>
        {% endfor %}
    </main>

    <aside>
        <h3>Meu perfil</h3>
        <p>@meu_usuario</p>

        <h3>Sugestões para você</h3>
        <p>@maria</p>
        <p>@pedro</p>
        <p>@carolina</p>
    </aside>

</div>

</body>
</html>

