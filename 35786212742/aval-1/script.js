// Aguarda o carregamento completo do documento HTML
document.addEventListener("DOMContentLoaded", () => {
    
        // --- VARIÁVEIS DOS ELEMENTOS ---
            const btnVoltar = document.querySelector('.btn-voltar');
                const btnMaximizar = document.querySelector('.btn-maximizar');
                    const editorContainer = document.querySelector('.editor-container');
                        const codeTextarea = document.querySelector('.code-textarea');
                            const lineNumbers = document.querySelector('.line-number');

                                // --- 1. BOTÃO VOLTAR ---
                                    btnVoltar.addEventListener('click', () => {
                                            // Aqui você pode colocar a URL real da sua página inicial
                                                    // Exemplo: window.location.href = 'index.html';
                                                            alert('Voltando para a página inicial...');
                                                                });

                                                                    // --- 2. BOTÃO MAXIMIZAR ---
                                                                        btnMaximizar.addEventListener('click', () => {
                                                                                // Adiciona ou remove a classe 'maximizado' do container
                                                                                        editorContainer.classList.toggle('maximizado');
                                                                                                
                                                                                                        // Altera o texto do botão
                                                                                                                if (editorContainer.classList.contains('maximizado')) {
                                                                                                                            btnMaximizar.textContent = 'Restaurar';
                                                                                                                                    } else {
                                                                                                                                                btnMaximizar.textContent = 'Maximizar';
                                                                                                                                                        }
                                                                                                                                                            });

                                                                                                                                                                // --- 3. NUMERAÇÃO DE LINHAS DINÂMICA ---
                                                                                                                                                                    codeTextarea.addEventListener('input', () => {
                                                                                                                                                                            // Conta quantas quebras de linha existem no texto + 1 linha inicial
                                                                                                                                                                                    const totalLines = codeTextarea.value.split('\n').length;
                                                                                                                                                                                            
                                                                                                                                                                                                    // Cria os números das linhas
                                                                                                                                                                                                            let numbersHTML = '';
                                                                                                                                                                                                                    for (let i = 1; i <= totalLines; i++) {
                                                                                                                                                                                                                                numbersHTML += `<div>${i}</div>`;
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                
                                                                                                                                                                                                                                                        // Atualiza a div dos números
                                                                                                                                                                                                                                                                lineNumbers.innerHTML = numbersHTML;
                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                        // --- 4. SUPORTE À TECLA TAB NO EDITOR ---
                                                                                                                                                                                                                                                                            codeTextarea.addEventListener('keydown', (e) => {
                                                                                                                                                                                                                                                                                    if (e.key === 'Tab') {
                                                                                                                                                                                                                                                                                                e.preventDefault(); // Impede o comportamento padrão (pular para o próximo elemento)
                                                                                                                                                                                                                                                                                                            
                                                                                                                                                                                                                                                                                                                        // Insere 4 espaços na posição do cursor
                                                                                                                                                                                                                                                                                                                                    const start = codeTextarea.selectionStart;
                                                                                                                                                                                                                                                                                                                                                const end = codeTextarea.selectionEnd;
                                                                                                                                                                                                                                                                                                                                                            codeTextarea.value = codeTextarea.value.substring(0, start) + "    " + codeTextarea.value.substring(end);
                                                                                                                                                                                                                                                                                                                                                                        
                                                                                                                                                                                                                                                                                                                                                                                    // Reposiciona o cursor após os espaços
                                                                                                                                                                                                                                                                                                                                                                                                codeTextarea.selectionStart = codeTextarea.selectionEnd = start + 4;
                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                                                                                                            });