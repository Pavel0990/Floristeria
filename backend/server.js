require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors()); // Permite solicitudes desde otros dominios
app.use(express.json()); // Permite recibir datos en formato JSON

// Variables
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI;

// Conexión a MongoDB
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error de conexión:', err));

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.send('🌸 Bienvenido a la API de la Floristería');
});

// Rutas API
app.use('/api/flowers', require('./routes/floresRoutes')); // CRUD flores
app.use('/api/users', require('./routes/usuariosRoutes')); // Registro/Login
app.use('/api/orders', require('./routes/pedidosRoutes')); // Pedidos

// Iniciar servidor
app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en puerto ${port}`);
});
