# Chat em Tempo Real

Atividade da disciplina **Desenvolvimento Voltado à Web III** (UNIGRAN – Aulas 01 a 08).

Aplicação web feita com **Node.js** que implementa um chat em tempo real. Vários usuários podem se conectar ao mesmo tempo e trocar mensagens instantaneamente usando **WebSocket**. As mensagens ficam salvas em um arquivo **JSON**, então quem entra no chat vê o histórico das conversas.

Aluna: Daiane Pereira Cesar Centurion

## Tecnologias usadas

- Node.js
- Módulo nativo `http` (servidor que entrega a interface)
- Módulo nativo `fs` (leitura dos arquivos e gravação do JSON)
- [ws](https://www.npmjs.com/package/ws) (servidor WebSocket)
- [mime-types](https://www.npmjs.com/package/mime-types) (tipo de cada arquivo enviado ao navegador)
- [nodemon](https://www.npmjs.com/package/nodemon) (reinicia o servidor sozinho durante o desenvolvimento)
- HTML, CSS e JavaScript no navegador

## Estrutura do projeto

```
chat-tempo-real/
├── server.js              # servidor HTTP que entrega a interface (pasta public)
├── modulos/
│   ├── websocket.js       # módulo que gerencia as conexões WebSocket
│   └── mensagens.js       # módulo que salva e lê as mensagens no JSON
├── dados/
│   └── mensagens.json     # arquivo onde as mensagens ficam guardadas
├── public/
│   ├── chat.html          # página do chat
│   ├── css/style.css      # estilo da página
│   └── js/init.js         # WebSocket do lado do cliente
├── package.json
└── README.md
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (o NPM já vem junto)

Para conferir se está instalado, rode no terminal:

```bash
node -v
npm -v
```

## Como instalar as dependências

1. Baixe ou clone o projeto:

```bash
git clone https://github.com/daianepereirac/chat-tempo-real.git
```

2. Entre na pasta do projeto:

```bash
cd chat-tempo-real
```

3. Instale as dependências:

```bash
npm install
```

## Como executar o servidor

```bash
npm start
```

Se aparecer a mensagem abaixo no terminal, o servidor está funcionando:

```
Servidor rodando em http://localhost:3000
```

Durante o desenvolvimento também dá para usar o nodemon, que reinicia o servidor sempre que um arquivo é salvo:

```bash
npm run dev
```

Para parar o servidor, aperte `Ctrl + C` no terminal.

## Como acessar a aplicação no navegador

1. Com o servidor rodando, abra o navegador e acesse: **http://localhost:3000**
2. A primeira mensagem que você enviar será o seu **nome**.
3. Depois disso é só digitar as mensagens e clicar em **Enviar** (ou apertar Enter).
4. Para testar com vários usuários, abra **outras abas ou outro navegador** no mesmo endereço. As mensagens aparecem na hora em todas as telas.

Para acessar de outro computador ou celular na mesma rede Wi-Fi, use o IP do computador que está rodando o servidor, por exemplo: `http://192.168.0.10:3000`.

## Como funciona

- O `server.js` cria um servidor HTTP na porta 3000 que entrega os arquivos da pasta `public` (HTML, CSS e JS).
- O servidor WebSocket (`modulos/websocket.js`) usa a mesma porta do servidor HTTP. Quando alguém se conecta, ele recebe as mensagens antigas e o pedido para enviar o nome.
- Cada mensagem enviada passa pelo servidor, é salva no `dados/mensagens.json` (`modulos/mensagens.js`) e depois é enviada para todos os usuários conectados (broadcast).
- As mensagens trocadas entre cliente e servidor estão no formato JSON, com os tipos `set-name`, `set-message` e `show-message`.
- Quando um usuário sai, os outros são avisados.

Para apagar o histórico do chat, pare o servidor e deixe o arquivo `dados/mensagens.json` só com `[]`.
