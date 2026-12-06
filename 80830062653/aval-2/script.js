
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pink Store</title>

<style>
body {
    margin: 0;
        font-family: Arial, sans-serif;
            background: #fff5f8;
                color: #444;
                }

                header {
                    background: #ed6b9b;
                        color: white;
                            text-align: center;
                                padding: 25px;
                                }

                                nav {
                                    background: #d94d82;
                                        padding: 15px;
                                            text-align: center;
                                            }

                                            nav a {
                                                color: white;
                                                    text-decoration: none;
                                                        margin: 15px;
                                                        }

                                                        .banner {
                                                            text-align: center;
                                                                padding: 50px 15px;
                                                                    background: #ffe0eb;
                                                                    }

                                                                    .banner h2 {
                                                                        color: #c43870;
                                                                            font-size: 32px;
                                                                            }

                                                                            h2 {
                                                                                text-align: center;
                                                                                }

                                                                                .produtos {
                                                                                    padding: 30px 15px;
                                                                                    }

                                                                                    .lista {
                                                                                        display: flex;
                                                                                            flex-wrap: wrap;
                                                                                                justify-content: center;
                                                                                                    gap: 20px;
                                                                                                    }

                                                                                                    .card {
                                                                                                        background: white;
                                                                                                            width: 220px;
                                                                                                                padding: 15px;
                                                                                                                    text-align: center;
                                                                                                                        border-radius: 12px;
                                                                                                                            box-shadow: 0 3px 10px #e8cbd5;
                                                                                                                            }

                                                                                                                            .card img {
                                                                                                                                width: 100%;
                                                                                                                                    height: 180px;
                                                                                                                                        object-fit: cover;
                                                                                                                                            border-radius: 10px;
                                                                                                                                            }

                                                                                                                                            .preco {
                                                                                                                                                color: #d94d82;
                                                                                                                                                    font-size: 21px;
                                                                                                                                                        font-weight: bold;
                                                                                                                                                        }

                                                                                                                                                        button {
                                                                                                                                                            background: #ed6b9b;
                                                                                                                                                                color: white;
                                                                                                                                                                    border: none;
                                                                                                                                                                        padding: 12px 20px;
                                                                                                                                                                            border-radius: 20px;
                                                                                                                                                                                cursor: pointer;
                                                                                                                                                                                }

                                                                                                                                                                                footer {
                                                                                                                                                                                    background: #d94d82;
                                                                                                                                                                                        color: white;
                                                                                                                                                                                            text-align: center;
                                                                                                                                                                                                padding: 20px;
                                                                                                                                                                                                }
                                                                                                                                                                                                </style>
                                                                                                                                                                                                </head>

                                                                                                                                                                                                <body>

                                                                                                                                                                                                <header>
                                                                                                                                                                                                    <h1>💗 PINK STORE</h1>
                                                                                                                                                                                                        <p>Sua loja favorita!</p>
                                                                                                                                                                                                        </header>

                                                                                                                                                                                                        <nav>
                                                                                                                                                                                                            <a href="#inicio">Início</a>
                                                                                                                                                                                                                <a href="#produtos">Produtos</a>
                                                                                                                                                                                                                    <a href="#sobre">Sobre nós</a>
                                                                                                                                                                                                                    </nav>

                                                                                                                                                                                                                    <section class="banner" id="inicio">
                                                                                                                                                                                                                        <h2>Ofertas especiais!</h2>
                                                                                                                                                                                                                            <p>Encontre tudo o que você procura em um só lugar.</p>
                                                                                                                                                                                                                                <p>✨ Qualidade, beleza e preço baixo!</p>
                                                                                                                                                                                                                                </section>

                                                                                                                                                                                                                                <section class="produtos" id="produtos">
                                                                                                                                                                                                                                    <h2>✨ Nossos produtos</h2>

                                                                                                                                                                                                                                        <div class="lista">

                                                                                                                                                                                                                                                <div class="card">
                                                                                                                                                                                                                                                            <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400" alt="Bolsa">
                                                                                                                                                                                                                                                                        <h3>Bolsa elegante</h3>
                                                                                                                                                                                                                                                                                    <p class="preco">R$ 99,90</p>
                                                                                                                                                                                                                                                                                                <button onclick="alert('Produto selecionado!')">Comprar</button>
                                                                                                                                                                                                                                                                                                        </div>

                                                                                                                                                                                                                                                                                                                <div class="card">
                                                                                                                                                                                                                                                                                                                            <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400" alt="Sapato">
                                                                                                                                                                                                                                                                                                                                        <h3>Sandália</h3>
                                                                                                                                                                                                                                                                                                                                                    <p class="preco">R$ 79,90</p>
                                                                                                                                                                                                                                                                                                                                                                <button onclick="alert('Produto selecionado!')">Comprar</button>
                                                                                                                                                                                                                                                                                                                                                                        </div>

                                                                                                                                                                                                                                                                                                                                                                                <div class="card">
                                                                                                                                                                                                                                                                                                                                                                                            <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400" alt="Roupa">
                                                                                                                                                                                                                                                                                                                                                                                                        <h3>Look feminino</h3>
                                                                                                                                                                                                                                                                                                                                                                                                                    <p class="preco">R$ 119,90</p>
                                                                                                                                                                                                                                                                                                                                                                                                                                <button onclick="alert('Produto selecionado!')">Comprar</button>
                                                                                                                                                                                                                                                                                                                                                                                                                                        </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                                <div class="card">
                                                                                                                                                                                                                                                                                                                                                                                                                                                            <img src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400" alt="Cosméticos">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        <h3>Kit de beleza</h3>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    <p class="preco">R$ 49,90</p>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <button onclick="alert('Produto selecionado!')">Comprar</button>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            </section>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            <section id="sobre" class="produtos">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <h2>Sobre nossa loja 💕</h2>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    <p style="text-align:center">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            A Pink Store oferece produtos de qualidade,
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    preços acessíveis e novidades para você!
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        </p>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        </section>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        <footer>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            <p>Instagram: @pinkstore</p>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <p>© 2026 Pink Store</p>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </footer>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </body>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </html>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                