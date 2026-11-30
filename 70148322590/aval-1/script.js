const SENHA_CORRETA = "1914";
const MAX_TENTATIVAS = 3;

const btn = document.getElementById("btnAcessar");
const mensagem = document.getElementById("mensagem");

function mostrar(texto, classe) {
  mensagem.textContent = texto;
    mensagem.className = "mensagem " + classe;
    }

    function validarSenha() {
      let tentativas = 0;
        let acertou = false;
          let senha;

            do {
                senha = prompt("Digite sua senha:");

                    // Se o usuário cancelar, encerra
                        if (senha === null) {
                              mostrar("Operação cancelada.", "aviso");
                                    return;
                                        }

                                            tentativas++;

                                                if (senha === SENHA_CORRETA) {
                                                      acertou = true;
                                                          } else {
                                                                const restantes = MAX_TENTATIVAS - tentativas;
                                                                      if (restantes > 0) {
                                                                              alert("Senha incorreta! Restam " + restantes + " tentativa(s).");
                                                                                    }
                                                                                        }
                                                                                          } while (!acertou && tentativas < MAX_TENTATIVAS);

                                                                                            if (acertou) {
                                                                                                mostrar("Bem-vindo! Acesso liberado.", "sucesso");
                                                                                                  } else {
                                                                                                      mostrar("Acesso bloqueado! Tentativas esgotadas.", "erro");
                                                                                                          btn.disabled = true;
                                                                                                            }
                                                                                                            }

                                                                                                            btn.addEventListener("click", validarSenha);