const http = require("node:http");

http.createServer(function(){
    console.log("Servidor funcinado !");
}).listen(3000);

// 1 - A função createServe chama uma outra função dentro dela. Quem chama é o cliente (Client-side) 
// 2 - Cliente faz solicitação (request) e a páguida retorna alguma coisa "function dentro do creatServer" (Response)
// 3 - A função creatServer espera qual a porta deve abrir - 3000
// 3 - Entretanto, precisamos passar na URL o endereço IP da minha máquina (127.0.0.1) + a porta (listen(3000))  = url -> 127.0.0.1:3000
// 4 - Agr você executa no cmd do VsCode -> node .\src\server.js