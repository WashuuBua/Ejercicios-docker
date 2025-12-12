const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    mensaje: '¡Hola desde tu contenedor de Node.js!',
    fecha: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});