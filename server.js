// server.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const firebaseRoutes = require('./routes/firebaseRoutes');


const app = express();
app.use(cors());
app.use(express.json());


// Rutas API
app.use('/api/firebase', firebaseRoutes);
console.log("Rutas de Firebase cargadas en /api/firebase");


// Servir frontend estático
app.use(express.static(path.join(__dirname, 'public')));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));