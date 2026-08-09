const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());

// Modelo de datos Mongoose
const TareaSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    fecha: { type: Date, default: Date.now }
});
const Tarea = mongoose.model('Tarea', TareaSchema);

// Conexión a MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log('Conectado exitosamente a MongoDB'))
    .catch(err => console.error('Error al conectar a MongoDB:', err));

// Rutas solicitadas
app.get('/health', (req, res) => {
    const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
    res.status(200).json({ status: 'ok', database: dbStatus });
});

app.get('/tareas', async (req, res) => {
    try {
        const tareas = await Tarea.find().sort({ fecha: -1 });
        res.status(200).json(tareas);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener las tareas' });
    }
});

app.post('/tareas', async (req, res) => {
    try {
        const { titulo, fecha } = req.body;
        if (!titulo) {
            return res.status(400).json({ error: 'El campo titulo es requerido' });
        }
        const nuevaTarea = new Tarea({
            titulo,
            fecha: fecha ? new Date(fecha) : new Date()
        });
        await nuevaTarea.save();
        res.status(201).json(nuevaTarea);
    } catch (error) {
        res.status(500).json({ error: 'Error al crear la tarea' });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor API ejecutándose en el puerto ${PORT}`);
});