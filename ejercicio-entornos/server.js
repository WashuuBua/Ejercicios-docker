const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>Modo: ${process.env.NODE_ENV}</h1>
    <p>Si cambias este texto en Dev, se actualiza solo.</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Corriendo en modo: ${process.env.NODE_ENV}`);
});