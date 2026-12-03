javascript
const inputBusca = document.querySelector('#busca');
const botaoBuscar = document.querySelector('#btn-buscar');
const resultado = document.querySelector('#resultado');

async function buscarLivros() {
  const termo = inputBusca.value.trim();
    if (!termo) {
        resultado.textContent = 'Digite o nome de um livro para buscar.';
            return;
              }

                resultado.textContent = 'Carregando...';

                  try {
                      const resposta = await fetch(
                            `https://openlibrary.org{encodeURIComponent(termo)}`
                                );
                                    const dados = await resposta.json();
                                        const livros = dados.docs.slice(0, 5);

                                            resultado.innerHTML = livros
                                                  .map(
                                                          (livro) =>
                                                                    `<p><strong>${livro.title}</strong> — ${
                                                                                livro.author_name ? livro.author_name.join(', ') : 'Autor desconhecido'
                                                                                          }</p>`
                                                                                                )
                                                                                                      .join('');
                                                                                                        } catch (erro) {
                                                                                                            resultado.textContent = 'Não foi possível carregar os resultados agora.';
                                                                                                              }
                                                                                                              }

                                                                                                              botaoBuscar.addEventListener('click',