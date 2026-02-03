const http = require("node:http");

const messageResponse = {
    message: "Hello my frined"
}
const messageResponseJSON = JSON.stringify(messageResponse); // dados em formato JSON

http.createServer(function(request , response){
    // console.log("Servidor funcionando !");
    response.writeHead(200 , {"content-type":"application/json; charset=utf-8"}); // Dados informativos JSON, (200 = sucesso). CONTENT-TYPE = Estou definindo qual o estilo (text/html ou application/json) e como (charset=utf-8) o navegador vai ler a minha página web.
    response.end(messageResponseJSON); // retorna dados final
}).listen(3000); // porta 3000 

// 1 - A função createServe chama uma outra função dentro dela. Quem chama é o cliente (Client-side) 
// 2 - Cliente faz solicitação (request) e a páguida retorna alguma coisa "function dentro do creatServer" (Response)
// 3 - A função creatServer espera qual a porta deve abrir - 3000
// 3 - Entretanto, precisamos passar na URL o endereço IP da minha máquina (127.0.0.1) + a porta (listen(3000))  = url -> 127.0.0.1:3000
// 4 - Agr você executa no cmd do VsCode -> node .\src\server.js e recarrega a página web

// 5 - ATENÇÃO. dentro de funcion add dois paramentros - request e response. Ambas já possuem funções padrão do node
// 6 - response.end é o retorno final (response) para o nosso cliente; 
// 7 - 