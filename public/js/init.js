// Lado do cliente: conecta no servidor WebSocket e mostra as mensagens na tela
var nome = '';
var conectado = false;

var chat = document.getElementById('chat');
var campoMensagem = document.getElementById('mensagem');
var botaoEnviar = document.getElementById('enviar');
var caixaStatus = document.getElementById('status');
var textoStatus = document.getElementById('status-texto');

// o WebSocket esta no mesmo endereco e porta da pagina
var connection = new WebSocket('ws://' + location.host);

connection.onopen = () => {
    conectado = true;
    caixaStatus.className = 'online';
    textoStatus.textContent = 'Conectado';
};

connection.onclose = () => {
    conectado = false;
    caixaStatus.className = '';
    textoStatus.textContent = 'Desconectado';
};

connection.onerror = (error) => {
    console.log(error);
};

connection.onmessage = (message) => {
    var dados = JSON.parse(message.data);

    if (dados.type == 'show-message') {
        mensagens(dados.sender, dados.message, dados.color, dados.side, dados.date);
        // rola o chat para baixo para mostrar a ultima mensagem
        chat.scrollTop = chat.scrollHeight;
    } else if (dados.type == 'online') {
        textoStatus.textContent = 'Conectado - ' + dados.total + ' online';
    }
};

// cria o balao da mensagem e coloca no chat
var mensagens = (nome, mensagem, cor, lado, data) => {
    var linha = document.createElement('div');

    // mensagens do servidor aparecem no meio, como um aviso
    if (nome == 'Servidor') {
        linha.className = 'linha aviso';
        var aviso = document.createElement('span');
        aviso.textContent = mensagem;
        linha.appendChild(aviso);
        chat.appendChild(linha);
        return;
    }

    linha.className = 'linha ' + lado;

    // bolinha com a primeira letra do nome, na cor do usuario
    var avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.style.backgroundColor = cor;
    avatar.textContent = nome.charAt(0).toUpperCase();

    var balao = document.createElement('div');
    balao.className = 'balao';

    var spanNome = document.createElement('div');
    spanNome.className = 'nome';
    spanNome.style.color = cor;
    spanNome.textContent = nome;
    balao.appendChild(spanNome);

    // textContent evita que alguem mande codigo HTML no chat
    var texto = document.createElement('div');
    texto.className = 'texto';
    texto.textContent = mensagem;
    balao.appendChild(texto);

    if (data) {
        var spanData = document.createElement('div');
        spanData.className = 'data';
        spanData.textContent = data;
        balao.appendChild(spanData);
    }

    linha.appendChild(avatar);
    linha.appendChild(balao);
    chat.appendChild(linha);
};

var enviar = () => {
    var mensagem = campoMensagem.value.trim();

    if (mensagem != '' && conectado) {
        // a primeira mensagem enviada e o nome do usuario
        if (nome == '') {
            connection.send(JSON.stringify({ type: 'set-name', message: mensagem }));
            nome = mensagem;
            campoMensagem.placeholder = 'Digite sua mensagem...';
        } else {
            connection.send(JSON.stringify({ type: 'set-message', message: mensagem }));
        }
        campoMensagem.value = '';
    }
    campoMensagem.focus();
};

botaoEnviar.addEventListener('click', enviar);

// tambem envia apertando Enter
campoMensagem.addEventListener('keypress', (evento) => {
    if (evento.key == 'Enter') {
        enviar();
    }
});
