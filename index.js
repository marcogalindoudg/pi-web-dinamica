const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🚀 Base de datos conectada con éxito en la nube'))
  .catch(err => console.error('❌ Error al conectar a la base de datos:', err));

const TenisSchema = new mongoose.Schema({
  modelo: { type: String, required: true },
  marca: { type: String, required: true },
  precio: { type: Number, required: true },
  disponibilidad: { type: String, default: 'Disponible' }
});

const Tenis = mongoose.model('Tenis', TenisSchema);

app.get('/', async (req, res) => {
  try {
    const catalogo = await Tenis.find();
    
    const guardado = req.query.guardado || '';

    let filasTabla = '';
    if (catalogo.length === 0) {
      filasTabla = `<tr><td colspan="4" style="text-align:center; color:#94a3b8; padding: 30px;">No hay registros en el catálogo. ¡Agrega el primero!</td></tr>`;
    } else {
      catalogo.forEach(item => {
        filasTabla += `
          <tr>
            <td><strong>${item.modelo}</strong></td>
            <td>${item.marca}</td>
            <td>$${item.precio} MXN</td>
            <td><span class="badge">Disponible</span></td>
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
      <title>Catálogo Premium - Proyecto Integrador</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
        
        /* Fondo llamativo estilo Sneaker Store Premium */
        body { 
          background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #7c3aed 100%);
          background-attachment: fixed;
          color: #333; 
          padding: 30px 15px; 
          display: flex; 
          justify-content: center; 
        }

        .container { 
          width: 100%; 
          max-width: 1000px; 
          background: rgba(255, 255, 255, 0.96); 
          padding: 40px 30px; 
          border-radius: 20px; 
          box-shadow: 0 20px 40px rgba(0,0,0,0.3); 
        }

        /* Encabezado Estilizado */
        .header-box {
          text-align: center;
          margin-bottom: 40px;
          background: #0f172a;
          padding: 20px;
          border-radius: 15px;
          color: white;
          box-shadow: 0 8px 16px rgba(0,0,0,0.15);
          position: relative;
        }
        h1 { font-size: 32px; font-weight: 800; letter-spacing: -0.5px; margin-bottom: 5px; }
        p.subtitle { color: #94a3b8; font-size: 15px; }
        
        .badge-live {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(22, 163, 74, 0.2);
          color: #4ade80;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: bold;
          border: 1px solid #22c55e;
        }

        .grid { display: grid; grid-template-columns: 1fr; gap: 35px; }
        @media (min-width: 768px) { .grid { grid-template-columns: 1fr 1.3fr; } }

        /* Tarjetas con efectos de luz */
        .card { 
          background: #ffffff; 
          padding: 25px; 
          border-radius: 14px; 
          border: 1px solid #e2e8f0;
          box-shadow: 0 10px 25px rgba(15, 23, 42, 0.04);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .card-form {
          border-left: 5px solid #3b82f6;
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.2);
        }
        .card-table {
          border-left: 5px solid #7c3aed;
        }
        
        h2 { font-size: 20px; color: #1e293b; margin-bottom: 20px; font-weight: 700; }

        /* Inputs estilizados */
        .form-group { margin-bottom: 18px; }
        label { display: block; margin-bottom: 6px; font-size: 13px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; }
        input[type="text"], input[type="number"] { 
          width: 100%; 
          padding: 12px; 
          border: 2px solid #cbd5e1; 
          border-radius: 8px; 
          font-size: 14px; 
          transition: all 0.3s;
          background: #f8fafc;
        }
        input:focus { 
          border-color: #3b82f6; 
          background: #fff; 
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.15);
          outline: none;
        }

        /* Botón con degradado animado */
        button { 
          width: 100%; 
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); 
          color: white; 
          border: none; 
          padding: 14px; 
          border-radius: 8px; 
          font-size: 15px; 
          font-weight: bold; 
          cursor: pointer; 
          transition: all 0.3s;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
        }
        button:hover { 
          background: linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%);
          transform: translateY(-1px);
          box-shadow: 0 6px 15px rgba(37, 99, 235, 0.3);
        }

        /* Tabla estilizada tipo Dashboard */
        .table-container { width: 100%; overflow-x: auto; }
        table { width: 100%; border-collapse: collapse; font-size: 14px; }
        th, td { padding: 14px 16px; text-align: left; border-bottom: 1px solid #e2e8f0; }
        th { background-color: #0f172a; color: white; font-weight: 600; text-transform: uppercase; font-size: 12px; letter-spacing: 0.5px; }
        tr:hover { background-color: #f8fafc; }
        
        /* Efecto Glow en filas cargadas */
        tr:first-child td { background-color: rgba(243, 244, 246, 0.5); }

        .badge { 
          background: #dcfce7; 
          color: #166534; 
          padding: 5px 10px; 
          border-radius: 20px; 
          font-size: 12px; 
          font-weight: 700; 
          display: inline-block;
          box-shadow: 0 2px 5px rgba(22, 101, 52, 0.1);
        }

        /* Recursos externos estilizados */
        .resources-box { margin-top: 40px; padding: 25px; background: #f8fafc; border-radius: 14px; border: 1px solid #e2e8f0; text-align: center; }
        .resources-title { font-size: 16px; font-weight: 700; color: #334155; margin-bottom: 15px; display: flex; align-items: center; justify-content: center; gap: 8px; }
        .btn-container { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
        .res-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: bold; color: white; transition: transform 0.2s; }
        .res-btn:hover { transform: translateY(-2px); }

        .footer { margin-top: 35px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 20px; line-height: 1.6; }

        /* LETRERO FLOTANTE ANIMADO (Toast Notification) */
        .toast {
          position: fixed;
          top: -100px;
          left: 50%;
          transform: translateX(-50%);
          background: #10b981;
          color: white;
          padding: 16px 24px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(16, 185, 129, 0.4);
          font-weight: 600;
          font-size: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          z-index: 9999;
          transition: top 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .toast.show { top: 25px; }
        .toast-close { cursor: pointer; font-weight: bold; margin-left: 15px; opacity: 0.8; }
        .toast-close:hover { opacity: 1; }
      </style>
    </head>
    <body>

      <div id="successToast" class="toast">
        <span>✅ ¡Registro de "<strong>${guardado}</strong>" guardado con éxito en MongoDB Atlas!</span>
        <span class="toast-close" onclick="closeToast()">×</span>
      </div>

      <div class="container">
        <div class="header-box">
          <span class="badge-live">● Render • Live</span>
          <h1>👟 Sistema de Catálogo Comercial</h1>
          <p class="subtitle">Proyecto Integrador Final - Catálogo Dinámico Responsivo</p>
        </div>
        
        <div class="grid">
          <div class="card card-form">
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

          <div class="card card-table">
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

        <div class="resources-box">
          <div class="resources-title">📁 Recursos Externos y Documentación del Proyecto</div>
          <div class="btn-container">
            <a href="https://www.youtube.com/watch?v=rQqOXwXvfHQ" target="_blank" class="res-btn" style="background: #ef4444;">
              🎥 Video: Introducción a MongoDB Atlas
            </a>
            <a href="https://render.com/docs" target="_blank" class="res-btn" style="background: #0f172a;">
              🚀 Documentación de Render Cloud
            </a>
            <a href="https://nodejs.org/es/docs/" target="_blank" class="res-btn" style="background: #16a34a;">
              🟢 Guía Oficial de Node.js
            </a>
          </div>
        </div>

        <div class="footer">
          <p><strong>Infraestructura Multi-Cloud:</strong> Servidor de Aplicaciones en Render Cloud interconectado con Persistencia de Datos en MongoDB Atlas.</p>
          <p>Diseño premium completamente optimizado para visualización responsiva móvil y de escritorio.</p>
        </div>
      </div>

      <script>
        const urlParams = new URLSearchParams(window.location.search);
        const guardadoVal = urlParams.get('guardado');
        
        // Si el parámetro 'guardado' existe en la URL, mostrar el letrero animado
        if (guardadoVal) {
          const toast = document.getElementById('successToast');
          toast.classList.add('show');
          
          // Se esconde automáticamente después de 4 segundos
          setTimeout(() => {
            closeToast();
          }, 4000);
        }

        function closeToast() {
          const toast = document.getElementById('successToast');
          toast.classList.remove('show');
          // Limpia la URL para evitar que se repita la animación si vuelven a recargar manualmente
          window.history.replaceState({}, document.title, "/");
        }
      </script>
    </body>
    </html>
    `;
    res.send(htmlResponse);
  } catch (error) {
    res.status(500).send('Error al cargar la interfaz del catálogo.');
  }
});

app.post('/agregar', async (req, res) => {
  try {
    const { modelo, marca, precio } = req.body;
    
    const nuevoTenis = new Tenis({
      modelo,
      marca,
      precio: parseFloat(precio)
    });

    await nuevoTenis.save();
    
    res.redirect(`/?guardado=${encodeURIComponent(modelo)}`);
  } catch (error) {
    res.status(500).json({ error: "No se pudo guardar el registro en la base de datos." });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor encendido en el puerto ${PORT}`);
});