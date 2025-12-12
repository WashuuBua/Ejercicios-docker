const http = require('http');
const port = 3002;

const requestHandler = (request, response) => {
  response.writeHead(200, {'Content-Type': 'application/json'});
  response.end(JSON.stringify({
    servicio: 'PRODUCTOS',
    data: ['Laptop Gamer', 'Mouse RGB', 'Teclado Mecánico'],
    mensaje: 'Respuesta desde el microservicio de Productos 💻'
  }));
};

const server = http.createServer(requestHandler);
server.listen(port, () => console.log(`Productos listo en puerto ${port}`));