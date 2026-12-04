// Seleciona os elementos principais do formulário
const form = document.getElementById('form-contato');
const inputTelefone = document.getElementById('telefone');
const aviso = document.getElementById('aviso');
const botaoEnviar = form.querySelector('button[type="submit"]');

// Máscara automática para telefone/WhatsApp: (00) 00000-0000
inputTelefone.addEventListener('input', function (evento) {
  let valor = evento.target.value.replace(/\D/g, ''); // Remove tudo que não é número
    valor = valor.substring(0, 11); // Limita a 11 dígitos

      if (valor.length > 6) {
          valor = valor.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
            } else if (valor.length > 2) {
                valor = valor.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
                  } else if (valor.length > 0) {
                      valor = valor.replace(/^(\d*)/, '($1');
                        }

                          evento.target.value = valor;
                          });

                          // Controle do envio do formulário
                          form.addEventListener('submit', function (evento) {
                            evento.preventDefault(); // Evita o recarregamento da página

                              // Captura os dados preenchidos
                                const dadosContato = {
                                    nome: document.getElementById('nome').value.trim(),
                                        email: document.getElementById('email').value.trim(),
                                            telefone: inputTelefone.value.trim(),
                                                assunto: document.getElementById('assunto').value,
                                                    mensagem: document.getElementById('mensagem').value.trim()
                                                      };

                                                        // Simula estado de carregamento no botão
                                                          const textoOriginal = botaoEnviar.textContent;
                                                            botaoEnviar.disabled = true;
                                                              botaoEnviar.textContent = 'Enviando...';

                                                                // Simula o tempo de envio (800ms)
                                                                  setTimeout(function () {
                                                                      console.log('Dados prontos para envio:', dadosContato);

                                                                          // Exibe a mensagem de sucesso
                                                                              aviso.style.display = 'block';

                                                                                  // Limpa os campos e restaura o botão
                                                                                      form.reset();
                                                                                          botaoEnviar.disabled = false;
                                                                                              botaoEnviar.textContent = textoOriginal;

                                                                                                  // Esconde o aviso de sucesso automaticamente após 5 segundos
                                                                                                      setTimeout(function () {
                                                                                                            aviso.style.display = 'none';
                                                                                                                }, 5000);
                                                                                                                  }, 800);
                                                                                                                  });
                                                                                                                  