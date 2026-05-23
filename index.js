const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para procesar datos de formularios y JSON
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// 1. Conexión a la Base de Datos en la Nube (MongoDB Atlas)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🚀 Base de datos conectada con éxito en la nube'))
  .catch(err => console.error('❌ Error al conectar a la base de datos:', err));

// 2. Definición del Modelo de Datos (Esquema para el Catálogo de Tenis)
const TenisSchema = new mongoose.Schema({
  modelo: { type: String, required: true },
  marca: { type: String, required: true },
  precio: { type: Number, required: true },
  disponibilidad: { type: String, default: 'Disponible' }
});

const Tenis = mongoose.model('Tenis', TenisSchema);

// 3. Ruta Principal (Renderiza la Interfaz Visual Responsiva con HTML y CSS)
app.get('/', async (req, res) => {
  try {
    // Obtener todos los registros actuales de la base de datos
    const catalogo = await Tenis.find();

    // Generar el HTML dinámico
    let filasTabla = '';
    if (catalogo.length === 0) {
      filasTabla = `<tr><td colspan="4" style="text-align:center; color:#777;">No hay registros en el catálogo. ¡Agrega el primero!</td></tr>`;
    } else {
      catalogo.forEach(item => {
        filasTabla += `
          <tr>
            <td><strong>${item.modelo}</strong></td>
            <td>${item.marca}</td>
            <td>$${item.precio} MXN</td>
            <td><span class="badge">${item.disponibilidad}</span></td>
          </tr>
        `;
      });
    }

    const htmlResponse = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Catálogo Web Dinámico - Proyecto Integrador</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        body { background-color: #f4f6f9; color: #333; padding: 20px; display: flex; justify-content: center; }
        .container { width: 100%; max-width: 900px; background: #ffffff; padding: 30px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
        h1 { color: #1e293b; margin-bottom: 10px; font-size: 28px; text-align: center; }
        p.subtitle { text-align: center; color: #64748b; margin-bottom: 30px; font-size: 15px; }
        .grid { display: grid; grid-template-columns: 1fr; gap: 30px; }
        @media (min-width: 768px) { .grid { grid-template-columns: 1fr 2fr; } }
        .card { background: #f8fafc; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0; }
        h2 { font-size: 18px; color: #334155; margin-bottom: 15px; border-bottom: 2px solid #cbd5e1; padding-bottom: 5px; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-size: 13px; font-weight: 600; color: #475569; }
        input[type="text"], input[type="number"] { width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 14px; outline: none; transition: border 0.2s; }
        input:focus { border-color: #3b82f6; }
        button { width: 100%; background: #2563eb; color: white; border: none; padding: 12px; border-radius: 6px; font-size: 14px; font-weight: bold; cursor: pointer; transition: background 0.2s; }
        button:hover { background: #1d4ed8; }
        .table-container { width: 100%; overflow-x: auto; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
        th { background-color: #0f172a; color: white; font-weight: 600; }
        tr:hover { background-color: #f1f5f9; }
        .badge { background: #dcfce7; color: #166534; padding: 4px 8px; border-radius: 12px; font-size: 12px; font-weight: 600; }
        .footer { margin-top: 35px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>👟 Sistema de Catálogo Comercial</h1>
        <p class="subtitle">Proyecto Integrador Final - Demostración de Base de Datos e Interfaz Dinámica Responsiva</p>
        
        <div class="grid">
          <div class="card">
            <h2>Registrar Nuevo Artículo</h2>
            <form action="/agregar" method="POST">
              <div class="form-group">
                <label for="modelo">Modelo / Silueta</label>
                <input type="text" id="modelo" name="modelo" placeholder="Ej. Jordan 1 High OG" required>
              </div>
              <div class="form-group">
                <label for="marca">Marca</label>
                <input type="text" id="marca" name="marca" placeholder="Ej. Nike" required>
              </div>
              <div class="form-group">
                <label for="precio">Precio ($ MXN)</label>
                <input type="number" id="precio" name="precio" placeholder="Ej. 4500" required>
              </div>
              <button type="submit">Guardar en Base de Datos</button>
            </form>
          </div>

          <div class="card">
            <h2>Inventario en Tiempo Real (MongoDB Atlas)</h2>
            <div class="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Modelo</th>
                    <th>Marca</th>
                    <th>Precio</th>
                    <th>Estatus</th>
                  </tr>
                </thead>
                <tbody>
                  ${filasTabla}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="footer">
          <p>Infraestructura: Servidor REST en Render Cloud | Persistencia: Clúster Gestionado MongoDB Atlas</p>
          <p>Diseño completamente adaptable y responsivo para dispositivos móviles y de escritorio.</p>
        </div>
      </div>
    </body>
    </html>
    `;
    res.send(htmlResponse);
  } catch (error) {
    res.status(500).send('Error al cargar la interfaz del catálogo.');
  }
});

// 4. Ruta POST para procesar el formulario de alta (CRUD - Create)
app.post('/agregar', async (req, res) => {
  try {
    const { modelo, marca, precio } = req.body;
    
    // Crear el nuevo documento en MongoDB
    const nuevoTenis = new Tenis({
      modelo,
      marca,
      precio: parseFloat(precio)
    });

    await nuevoTenis.save();
    
    // Redireccionar de vuelta a la página principal para ver el cambio reflejado inmediatamente
    res.redirect('/');
  } catch (error) {
    res.status(500).json({ error: "No se pudo guardar el registro en la base de datos." });
  }
});

// Inicialización del servidor
app.listen(PORT, () => {
  console.log(`Servidor encendido en el puerto ${PORT}`);
});