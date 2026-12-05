// Modulo que gerencia as conexoes WebSocket do chat
const WebSocket = require('ws');
const mensagens = require('./mensagens');

var users = [];
var colors = ['#2e7d32', '#00796b', '#1565c0', '#6a1b9a', '#ad1457', '#ef6c00', '#5d4037', '#00838f'];

// envia uma mensagem para todos os usuarios conectados
var enviarParaTodos = (dados) => {
    users.forEach((each) => {
        if (each.readyState === WebSocket.OPEN) {
            each.send(JSON.stringify(dados));
        }
    });
};

var iniciar = (server) => {
    const wsServer = new WebSocket.Server({ server: server });

    wsServer.on('connection', (ws) => {
        var user = { nome: '', cor: colors[Math.floor(Math.random() * colors.length)] };
        users.push(ws);
        console.log('Novo cliente conectado! Total: ' + users.length);

        // quando entra, recebe as mensagens antigas que estao salvas no JSON
        mensagens.listar().forEach((msg) => {
            ws.send(JSON.stringify({
                type: 'show-message',
                message: msg.mensagem,
                sender: msg.nome,
                color: msg.cor,
                date: msg.data,
                side: 'right'
            }));
        });

        // pede o nome do usuario
        ws.send(JSON.stringify({ type: 'show-message', message: 'Envie seu nome!', sender: 'Servidor', color: '#607d8b', side: 'right' }));

        ws.on('message', (message) => {
            console.log('received: %s', message);

            // se chegar algo que nao e JSON, ignora para o servidor nao cair
            var json;
            try {
                json = JSON.parse(message);
            } catch (erro) {
                console.log('Mensagem invalida recebida');
                return;
            }

            if (json.type == 'set-name') {
                user.nome = json.message;
                ws.send(JSON.stringify({ type: 'show-message', message: 'Seja bem vindo ' + user.nome + '!', sender: 'Servidor', color: user.cor, side: 'right' }));

                // avisa os outros que alguem entrou
                users.forEach((each) => {
                    if (each != ws && each.readyState === WebSocket.OPEN) {
                        each.send(JSON.stringify({ type: 'show-message', message: user.nome + ' entrou no chat!', sender: 'Servidor', color: user.cor, side: 'right' }));
                    }
                });
                enviarParaTodos({ type: 'online', total: users.length });

            } else if (json.type == 'set-message') {
                // salva a mensagem no arquivo JSON
                var nova = mensagens.salvar(user.nome, json.message, user.cor);

                users.forEach((each) => {
                    var side;
                    if (each != ws) {
                        side = 'right';
                    } else {
                        side = 'left';
                    }
                    if (each.readyState === WebSocket.OPEN) {
                        each.send(JSON.stringify({ type: 'show-message', message: nova.mensagem, sender: user.nome, color: user.cor, date: nova.data, side: side }));
                    }
                });
            }
        });

        // quando o usuario fecha a pagina, tira ele da lista
        ws.on('close', () => {
            users = users.filter((each) => each != ws);
            console.log('Cliente desconectado! Total: ' + users.length);
            if (user.nome != '') {
                enviarParaTodos({ type: 'show-message', message: user.nome + ' saiu do chat!', sender: 'Servidor', color: user.cor, side: 'right' });
            }
            enviarParaTodos({ type: 'online', total: users.length });
        });
    });
};

module.exports = { iniciar: iniciar };
