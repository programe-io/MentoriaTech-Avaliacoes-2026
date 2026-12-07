* {
        margin: 0;
            padding: 0;
                box-sizing: border-box;
                    font-family: Arial, sans-serif;263953
                    }

                    body {
                        background: #080d18;
                            color: white;
                                min-height: 100vh;
                                    display: flex;
                                        justify-content: center;
                                            align-items: center;
                                                padding: 20px;
                                                }

                                                .container {
                                                    width: 100%;
                                                        max-width: 500px;
                                                        }

                                                        header {
                                                            text-align: center;
                                                                margin-bottom: 25px;
                                                                }

                                                                header h1 {
                                                                    color: #42e6a4;
                                                                        font-size: 30px;
                                                                            margin-bottom: 8px;
                                                                            }

                                                                            header p {
                                                                                color: #aab5c5;
                                                                                }

                                                                                .card {
                                                                                    background: #151f32;
                                                                                        padding: 35px;
                                                                                            border-radius: 20px;
                                                                                                border: 1px solid #263953;
                                                                                                    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.4);
                                                                                                    }

                                                                                                    .icon {
                                                                                                        font-size: 45px;
                                                                                                            text-align: center;
                                                                                                                margin-bottom: 15px;
                                                                                                                }

                                                                                                                .card h2 {
                                                                                                                    text-align: center;
                                                                                                                        color: #42e6a4;
                                                                                                                            margin-bottom: 10px;
                                                                                                                            }

                                                                                                                            .descricao {
                                                                                                                                text-align: center;
                                                                                                                                    color: #aab5c5;
                                                                                                                                        font-size: 14px;
                                                                                                                                            margin-bottom: 25px;
                                                                                                                                            }

                                                                                                                                            form {
                                                                                                                                                display: flex;
                                                                                                                                                    flex-direction: column;
                                                                                                                                                    }

                                                                                                                                                    label {
                                                                                                                                                        margin-bottom: 8px;
                                                                                                                                                            margin-top: 15px;
                                                                                                                                                                font-weight: bold;
                                                                                                                                                                    color: #e5eaf2;
                                                                                                                                                                    }

                                                                                                                                                                    input {
                                                                                                                                                                        padding: 14px;
                                                                                                                                                                            border-radius: 10px;
                                                                                                                                                                                border: 1px solid #344760;
                                                                                                                                                                                    background: #0c1525;
                                                                                                                                                                                        color: white;
                                                                                                                                                                                            outline: none;
                                                                                                                                                                                                font-size: 15px;
                                                                                                                                                                                                }

                                                                                                                                                                                                input:focus {
                                                                                                                                                                                                    border-color: #42e6a4;
                                                                                                                                                                                                    }

                                                                                                                                                                                                    button {
                                                                                                                                                                                                        margin-top: 25px;
                                                                                                                                                                                                            padding: 15px;
                                                                                                                                                                                                                border: none;
                                                                                                                                                                                                                    border-radius: 10px;
                                                                                                                                                                                                                        background: #42e6a4;
                                                                                                                                                                                                                            color: #08131a;
                                                                                                                                                                                                                                font-size: 16px;
                                                                                                                                                                                                                                    font-weight: bold;
                                                                                                                                                                                                                                        cursor: pointer;
                                                                                                                                                                                                                                            transition: 0.3s;
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                            button:hover {
                                                                                                                                                                                                                                                background: #24c98a;
                                                                                                                                                                                                                                                    transform: scale(1.02);
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                    .resultado {
                                                                                                                                                                                                                                                        background: #0c1525;
                                                                                                                                                                                                                                                            border: 1px solid #344760;
                                                                                                                                                                                                                                                                border-radius: 12px;
                                                                                                                                                                                                                                                                    padding: 20px;
                                                                                                                                                                                                                                                                        margin-top: 25px;
                                                                                                                                                                                                                                                                            text-align: center;
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            .resultado h3 {
                                                                                                                                                                                                                                                                                color: #42e6a4;
                                                                                                                                                                                                                                                                                    margin-bottom: 10px;
                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                    .resultado p {
                                                                                                                                                                                                                                                                                        color: #aab5c5;
                                                                                                                                                                                                                                                                                            font-size: 14px;
                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                            footer {
                                                                                                                                                                                                                                                                                                text-align: center;
                                                                                                                                                                                                                                                                                                    margin-top: 20px;
                                                                                                                                                                                                                                                                                                        color: #77869c;
                                                                                                                                                                                                                                                                                                            font-size: 13px;
                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                            @media (max-width: 480px) {
                                                                                                                                                                                                                                                                                                                .card {
                                                                                                                                                                                                                                                                                                                        padding: 25px 20px;
                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                header h1 {
                                                                                                                                                                                                                                                                                                                                        font-size: 25px;
                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                            }eu
}