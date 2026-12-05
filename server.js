// Servidor HTTP que entrega a interface do chat (arquivos da pasta public)
const http = require('http');
const fs = require('fs');
const mime = require('mime-types');
const websocket = require('./modulos/websocket');

const porta = 3000;

const server = http.createServer((request, response) => {
    // separa o caminho da url (ex: /js/init.js)
    var q = new URL(request.url, 'http://localhost');
    var caminho = q.pathname;

    // se nao pediu nenhum arquivo, mostra a pagina do chat
    if (caminho == '/') {
        caminho = '/chat.html';
    }

    // nao deixa acessar arquivos fora da pasta public
    if (caminho.includes('..')) {
        response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end('Pagina invalida');
        return;
    }

    var arquivo = __dirname + '/public' + caminho;
    var tipoArquivo = mime.lookup(arquivo) || 'text/plain';

    fs.readFile(arquivo, (erro, conteudo) => {
        if (erro) {
            response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
            response.write('Pagina invalida');
            response.end();
        } else {
            response.writeHead(200, { 'Content-Type': tipoArquivo });
            response.write(conteudo);
            response.end();
        }
    });
});

// o servidor WebSocket usa o mesmo servidor HTTP (mesma porta)
websocket.iniciar(server);

server.listen(porta, () => {
    console.log('Servidor rodando em http://localhost:' + porta);
});
