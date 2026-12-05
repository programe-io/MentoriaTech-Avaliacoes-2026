function mostrarSenha() {
        const senha = document.querySelector(
                'input[type="password"], input[data-senha]'
                    );

                        if (senha.type === "password") {
                                senha.type = "text";
                                    } else {
                                            senha.type = "password";
                                                }
                                                }
}