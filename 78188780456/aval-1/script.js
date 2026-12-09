<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Barbearia Estilo</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #eeeeee;
            margin: 0;
            padding: 0;
        }

        header {
            background-color: #222222;
            color: white;
            text-align: center;
            padding: 20px;
        }

        section {
            background-color: white;
            margin: 20px;
            padding: 20px;
            border-radius: 10px;
        }

        h2 {
            color: #8B4513;
        }

        ul {
            line-height: 2;
        }

        button {
            background-color: #8B4513;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }

        footer {
            background-color: #222222;
            color: white;
            text-align: center;
            padding: 15px;
        }
    </style>
</head>

<body>

    <header>
        <h1>Barbearia Estilo</h1>
        <p>Seu estilo começa aqui!</p>
    </header>

    <section>
        <h2>Bem-vindo à nossa barbearia!</h2>
        <p>Oferecemos os melhores cortes de cabelo e barba para você.</p>
        <button onclick="mensagem()">Clique aqui</button>
    </section>

    <section>
        <h2>Nossos Serviços</h2>
        <ul>
            <li>Corte de cabelo</li>
            <li>Barba</li>
            <li>Sobrancelha</li>
            <li>Degradê</li>
        </ul>
    </section>

    <section>
        <h2>Preços</h2>
        <p>Corte de cabelo: R$ 30,00</p>
        <p>Barba: R$ 20,00</p>
        <p>Corte + Barba: R$ 45,00</p>
    </section>

    <section>
        <h2>Sobre Nós</h2>
        <p>Somos uma barbearia que busca oferecer qualidade, conforto e um bom atendimento aos clientes.</p>
    </section>

    <section>
        <h2>Contato</h2>
        <p>Telefone: (99) 99999-9999</p>
        <p>Endereço: Rua Principal, Centro.</p>
    </section>

    <section>
        <h2>Horário de Funcionamento</h2>
        <p>Segunda a sábado: 8h às 18h</p>
    </section>

    <footer>
        <p>Barbearia Estilo - Todos os direitos reservados.</p>
    </footer>

    <script>
        function mensagem() {
            alert("Bem-vindo à Barbearia Estilo! Será um prazer atender você.");
        }
    </script>

</body>
</html>