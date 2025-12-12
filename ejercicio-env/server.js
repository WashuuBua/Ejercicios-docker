const express = require('express');
const app = express();

const PORT = process.env.APP_PORT || 3000;
const VERSION = process.env.APP_VERSION || 'Desconocida';
const ENTORNO = process.env.NODE_ENV || 'development';

app.get('/', (req, res) => {
  res.json({
    mensaje: '¡Hola Configurable!',
    version: VERSION,
    entorno: ENTORNO,
    puerto_configurado: PORT
  });
});

app.listen(PORT, () => {
  console.log(`Servidor versión ${VERSION} corriendo en puerto ${PORT} en modo ${ENTORNO}`);
});