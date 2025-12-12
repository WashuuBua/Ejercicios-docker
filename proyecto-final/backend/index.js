const express = require('express');
const { Pool } = require('pg');
const { createClient } = require('redis');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const pgPool = new Pool({
  connectionString: process.env.DATABASE_URL
});

pgPool.query('CREATE TABLE IF NOT EXISTS mensajes (id SERIAL PRIMARY KEY, texto VARCHAR(255))')
  .catch(err => console.error(err));

const redisClient = createClient({
  url: process.env.REDIS_URL
});
redisClient.connect().catch(console.error);

app.get('/', async (req, res) => {
  const visitas = await redisClient.incr('visitas');
  const { rows } = await pgPool.query('SELECT texto FROM mensajes');

  res.json({
    visitas_redis: visitas,
    mensajes_postgres: rows
  });
});

app.post('/mensaje', async (req, res) => {
  const { texto } = req.body;
  await pgPool.query('INSERT INTO mensajes (texto) VALUES ($1)', [texto]);
  res.json({ status: 'Guardado' });
});

app.listen(3000, () => console.log('Backend corriendo en puerto 3000'));