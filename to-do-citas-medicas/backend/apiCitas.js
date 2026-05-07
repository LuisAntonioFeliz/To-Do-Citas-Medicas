const express = require('express');
const cors = require('cors');
const citasIniciales = require('./citas'); // Se importa el array

const app = express();
app.use(cors({
  origin: '*', // Permite cualquier origen (solo para desarrollo rápido)
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// Si citas.js exporta el array, se usa aquí
const citas = citasIniciales;

app.get('/citas', (req, res) => {
  res.json(citas);
});

app.listen(3001, '0.0.0.0', () => {
  console.log("🚀 Servidor corriendo en http://localhost:3001");
});