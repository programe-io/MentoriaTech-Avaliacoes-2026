const http = require('http');

const servidor = http.createServer((req, res) => {
    // Define o cabeçalho da resposta HTTP
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    
    // Envia o conteúdo para o cliente
    res.end('<h1>Servidor Node.js</h1><p>Comunicação cliente-servidor funcionando!</p>');
});

servidor.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});