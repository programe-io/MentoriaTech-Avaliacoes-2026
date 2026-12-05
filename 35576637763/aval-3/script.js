// 1. Seleção de elementos (Aula 3.01 - Introdução ao DOM)
const inputItem = document.getElementById('item-input');
const addBtn = document.getElementById('add-btn');
const listaCompras = document.getElementById('lista-compras');
const mensagemErro = document.getElementById('mensagem-erro');

// 2. Função de validação (Aula 3.05 - Inputs e Validação)
function validarInput(texto) {
    if (texto.trim() === '') {
            mensagemErro.textContent = 'O campo não pode estar vazio!';
                    mensagemErro.classList.remove('escondido');
                            return false;
                                }
                                    mensagemErro.classList.add('escondido');
                                        return true;
                                        }

                                        // 3. Função para adicionar item (Aula 3.03 - Criação de Elementos no DOM)
                                        function adicionarItem() {
                                            const textoItem = inputItem.value;

                                                // Valida antes de adicionar
                                                    if (!validarInput(textoItem)) return;

                                                        // Criando os elementos (LI, SPAN e BUTTON)
                                                            const li = document.createElement('li');
                                                                
                                                                    const span = document.createElement('span');
                                                                        span.textContent = textoItem;
                                                                            
                                                                                const btnRemover = document.createElement('button');
                                                                                    btnRemover.textContent = 'Remover';
                                                                                        btnRemover.classList.add('btn-remover');

                                                                                            // 4. Eventos nos elementos criados (Aula 3.02 - Eventos no JavaScript)
                                                                                                
                                                                                                    // Evento para riscar o item ao clicar nele
                                                                                                        span.addEventListener('click', () => {
                                                                                                                span.classList.toggle('riscado');
                                                                                                                    });

                                                                                                                        // Evento para remover o item (Aula 3.03 - Remoção de Elementos)
                                                                                                                            btnRemover.addEventListener('click', () => {
                                                                                                                                    li.remove(); // Método remove() aprendido na aula 3.03
                                                                                                                                        });

                                                                                                                                            // Montando a estrutura: LI -> SPAN + BUTTON
                                                                                                                                                li.appendChild(span);
                                                                                                                                                    li.appendChild(btnRemover);

                                                                                                                                                        // Adicionando o LI à lista principal
                                                                                                                                                            listaCompras.appendChild(li);

                                                                                                                                                                // Limpando o input após adicionar
                                                                                                                                                                    inputItem.value = '';
                                                                                                                                                                        inputItem.focus();
                                                                                                                                                                        }

                                                                                                                                                                        // 5. Escutando o clique no botão Adicionar (Aula 3.02)
                                                                                                                                                                        addBtn.addEventListener('click', adicionarItem);

                                                                                                                                                                        // Permitir adicionar apertando "Enter" no teclado
                                                                                                                                                                        inputItem.addEventListener('keypress', (e) => {
                                                                                                                                                                            if (e.key === 'Enter') {
                                                                                                                                                                                    adicionarItem();
                                                                                                                                                                                        }
                                                                                                                                                                                        });