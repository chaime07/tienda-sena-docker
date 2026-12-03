// API de ejemplo "Tienda SENA" - Curso Despliegue de Aplicaciones en Contenedores Docker
const express = require('express');
const cors = require('cors');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;
const TIENDA = process.env.TIENDA_NOMBRE || 'Tienda de Jaime';

app.use(cors());
app.use(express.json());

// Datos en memoria (en la semana 3 los guardaremos en una base de datos)
let productos = [
  { id: 1, nombre: 'Café artesanal molido 500 g', precio: 22000 },
  { id: 2, nombre: 'Panela orgánica en bloque 1 kg', precio: 8500 },
  { id: 3, nombre: 'Miel pura de abejas 350 ml', precio: 19000 },
  { id: 4, nombre: 'Arequipe casero 250 g', precio: 12000 },
  { id: 5, nombre: 'Chocolate de mesa tradicional 500 g', precio: 14500 }
];

// Estado del servicio: útil para saber en qué contenedor responde
app.get('/api/health', (req, res) => {
  res.json({ estado: 'ok', servicio: 'api-tienda', tienda: TIENDA, contenedor: os.hostname() });
});

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.post('/api/productos', (req, res) => {
  const { nombre, precio } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: 'nombre y precio son obligatorios' });
  }
  const nuevo = { id: productos.length ? Math.max(...productos.map(p => p.id)) + 1 : 1, nombre, precio: Number(precio) };
  productos.push(nuevo);
  res.status(201).json(nuevo);
});

app.listen(PORT, () => {
  console.log(`${TIENDA}: API escuchando en el puerto ${PORT}`);
});
