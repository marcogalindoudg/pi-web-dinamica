require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(express.json());

// Conexión a la Base de Datos en la nube
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mi_proyecto';
mongoose.connect(MONGO_URI)
  .then(() => console.log('🚀 Base de datos conectada con éxito en la nube'))
  .catch(err => console.error('❌ Error al conectar la base de datos:', err));

// Ruta principal requerida para verificar el funcionamiento
app.get('/', (req, res) => {
  res.json({
    mensaje: "¡Aplicación web dinámica funcionando en la nube!",
    estatus: "Éxito",
    estudiante: "Recién Egresado"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor encendido en el puerto ${PORT}`);
});