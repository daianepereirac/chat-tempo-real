// Modulo que salva e le as mensagens do chat em um arquivo JSON
const fs = require('fs');

const arquivo = __dirname + '/../dados/mensagens.json';

// le todas as mensagens do arquivo
var listar = () => {
    // se o arquivo ainda nao existe, cria ele com uma lista vazia
    if (!fs.existsSync(arquivo)) {
        fs.writeFileSync(arquivo, '[]');
    }
    var conteudo = fs.readFileSync(arquivo, 'utf-8');
    return JSON.parse(conteudo);
};

// adiciona uma mensagem nova e grava o arquivo de novo
var salvar = (nome, mensagem, cor) => {
    var lista = listar();
    var nova = {
        id: lista.length + 1,
        nome: nome,
        mensagem: mensagem,
        cor: cor,
        data: new Date().toLocaleString('pt-BR')
    };
    lista.push(nova);
    fs.writeFileSync(arquivo, JSON.stringify(lista, null, 2));
    return nova;
};

module.exports = { listar: listar, salvar: salvar };
