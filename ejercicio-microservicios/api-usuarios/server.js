const http = require('http');
const port = 3001;

const requestHandler = (request, response) => {
  response.writeHead(200, {'Content-Type': 'application/json'});
  response.end(JSON.stringify({
    servicio: 'USUARIOS',
    data: ['Juan', 'Maria', 'Pedro', 'Ana'],
    mensaje: 'Respuesta desde el microservicio de Usuarios 👥'
  }));
};

const server = http.createServer(requestHandler);
server.listen(port, () => console.log(`Usuarios listo en puerto ${port}`));