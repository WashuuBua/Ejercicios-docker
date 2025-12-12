const express = require('express');
const { MongoClient } = require('mongodb');
const app = express();

app.use(express.json());

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017';
const DB_NAME = 'miapp';
let db;

MongoClient.connect(MONGO_URL)
  .then(client => {
    db = client.db(DB_NAME);
    console.log(`¡Conectado a MongoDB en: ${MONGO_URL}!`);
  })
  .catch(err => console.error('Error fatal conectando a Mongo:', err));


app.get('/', (req, res) => {
  res.json({ mensaje: 'API con Mongo funcionando 🚀' });
});

app.get('/items', async (req, res) => {
  try {
    const items = await db.collection('items').find().toArray();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/items', async (req, res) => {
  try {
    const result = await db.collection('items').insertOne(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API escuchando en puerto ${PORT}`);
});