
* {
    margin: 0;
        padding: 0;
            box-sizing: border-box;
                font-family: Arial, sans-serif;
                }

                body {
                    background-color: #fafafa;
                        color: #262626;
                        }

                        .container {
                            width: 100%;
                                max-width: 400px;
                                    margin: 30px auto;
                                        background: white;
                                            border: 1px solid #dbdbdb;
                                                min-height: 600px;
                                                }

                                                header {
                                                    padding: 20px;
                                                        border-bottom: 1px solid #ddd;
                                                            display: flex;
                                                                justify-content: space-between;
                                                                    align-items: center;
                                                                    }

                                                                    .logo {
                                                                        font-family: cursive;
                                                                            font-size: 28px;
                                                                                font-weight: bold;
                                                                                }

                                                                                .perfil {
                                                                                    display: flex;
                                                                                        align-items: center;
                                                                                            padding: 20px;
                                                                                                gap: 20px;
                                                                                                }

                                                                                                .foto-perfil {
                                                                                                    width: 80px;
                                                                                                        height: 80px;
                                                                                                            border-radius: 50%;
                                                                                                                background: linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf);
                                                                                                                    padding: 4px;
                                                                                                                    }

                                                                                                                    .foto-perfil img {
                                                                                                                        width: 100%;
                                                                                                                            height: 100%;
                                                                                                                                border-radius: 50%;
                                                                                                                                    object-fit: cover;
                                                                                                                                        border: 3px solid white;
                                                                                                                                        }

                                                                                                                                        .informacoes {
                                                                                                                                            display: flex;
                                                                                                                                                gap: 15px;
                                                                                                                                                    text-align: center;
                                                                                                                                                    }

                                                                                                                                                    .informacoes strong {
                                                                                                                                                        display: block;
                                                                                                                                                        }

                                                                                                                                                        .bio {
                                                                                                                                                            padding: 0 20px 20px;
                                                                                                                                                                font-size: 14px;
                                                                                                                                                                }

                                                                                                                                                                button {
                                                                                                                                                                    border: none;
                                                                                                                                                                        background: #0095f6;
                                                                                                                                                                            color: white;
                                                                                                                                                                                padding: 9px 20px;
                                                                                                                                                                                    border-radius: 6px;
                                                                                                                                                                                        font-weight: bold;
                                                                                                                                                                                            cursor: pointer;
                                                                                                                                                                                            }

                                                                                                                                                                                            button:hover {
                                                                                                                                                                                                background: #1877f2;
                                                                                                                                                                                                }

                                                                                                                                                                                                .destaques {
                                                                                                                                                                                                    display: flex;
                                                                                                                                                                                                        justify-content: space-around;
                                                                                                                                                                                                            padding: 20px 0;
                                                                                                                                                                                                            }

                                                                                                                                                                                                            .destaque {
                                                                                                                                                                                                                width: 60px;
                                                                                                                                                                                                                    height: 60px;
                                                                                                                                                                                                                        border-radius: 50%;
                                                                                                                                                                                                                            background: #eee;
                                                                                                                                                                                                                                border: 2px solid #ccc;
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                .publicacoes {
                                                                                                                                                                                                                                    display: grid;
                                                                                                                                                                                                                                        grid-template-columns: repeat(3, 1fr);
                                                                                                                                                                                                                                            gap: 3px;
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                            .publicacoes img {
                                                                                                                                                                                                                                                width: 100%;
                                                                                                                                                                                                                                                    aspect-ratio: 1;
                                                                                                                                                                                                                                                        object-fit: cover;
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                        footer {
                                                                                                                                                                                                                                                            padding: 15px;
                                                                                                                                                                                                                                                                display: flex;
                                                                                                                                                                                                                                                                    justify-content: space-around;
                                                                                                                                                                                                                                                                        border-top: 1px solid #ddd;
                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                        