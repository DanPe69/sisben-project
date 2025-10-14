// routes/firebaseRoutes.js
const express = require('express');
const router = express.Router();
const svc = require('../services/firebaseService');


// Crear casa
router.post('/houses', async (req, res) => {
try {
const { id, address, municipality, social_stratum } = req.body;
if (!id || !address) return res.status(400).json({ error: 'Falta id o address' });
await svc.createHouse(id, { address, municipality, social_stratum });
res.json({ ok: true, message: 'Casa creada' });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Error creando casa' });
}
});


// Obtener todas las casas
router.get('/houses', async (req, res) => {
try {
const houses = await svc.getAllHouses();
res.json(houses);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Error leyendo casas' });
}
});


// Obtener casa por id
router.get('/houses/:id', async (req, res) => {
try {
const house = await svc.getHouseById(req.params.id);
if (!house) return res.status(404).json({ error: 'Casa no encontrada' });
res.json(house);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Error leyendo casa' });
}
});


// Agregar beneficiario
router.post('/houses/:id/beneficiaries', async (req, res) => {
try {
const beneficiary = req.body;
await svc.addBeneficiary(req.params.id, beneficiary);
res.json({ ok: true });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Error agregando beneficiario' });
}
});


// Leer beneficiarios
module.exports = router;