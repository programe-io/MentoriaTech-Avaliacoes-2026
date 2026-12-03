
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f0f2f5;
    color: #333;
}

header {
    background: linear-gradient(135deg, #6c63ff, #4834d4);
    color: white;
    text-align: center;
    padding: 30px 15px;
}

header h1 {
    margin-bottom: 10px;
}

.container {
    max-width: 650px;
    margin: 30px auto;
    padding: 15px;
}

.nova-publicacao,
.feed {
    background: white;
    padding: 20px;
    border-radius: 12px;
    margin-bottom: 25px;
    box-shadow: 0 3px 10px rgba(0,0,0,0.08);
}

h2 {
    margin-bottom: 15px;
    color: #4834d4;
}

input,
textarea {
    width: 100%;
    padding: 12px;
    margin-bottom: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 15px;
}

textarea {
    height: 100px;
    resize: vertical;
}

button {
    background: #6c63ff;
    color: white;
    border: none;
    padding: 11px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 15px;
}

button:hover {
    background: #4834d4;
}

.postagem {
    border: 1px solid #eee;
    padding: 15px;
    border-radius: 10px;
    margin-bottom: 15px;
    background: #fafafa;
}

.postagem h3 {
    color: #4834d4;
    margin-bottom: 8px;
}

.postagem p {
    margin-bottom: 12px;
    overflow-wrap: anywhere;
}

.acoes {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.acoes button {
    padding: 8px 12px;
    font-size: 13px;
}

.comentario {
    margin-top: 12px;
    padding: 10px;
    background: #eee;
    border-radius: 8px;
}

.comentario input {
    margin-top: 8px;
}

footer {
    text-align: center;
    padding: 20px;
    color: #777;
}

@media (max-width: 600px) {
    .container {
        margin: 15px auto;
    }

    header h1 {
        font-size: 24px;
    }
}
