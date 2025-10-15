// routes/firebaseRoutes.js
const express = require('express');
const router = express.Router();
const svc = require('../services/firebaseService');

// Ruta de prueba
router.get('/test', (req, res) => {
  res.json({ status: 'ok', message: 'Firebase conectado' });
});

// Crear hogar
router.post('/home', async (req, res) => {
  try {
    const { id, address, municipality, social_stratum } = req.body;
    if (!id || !address) return res.status(400).json({ error: 'Falta id o address' });

    await svc.createHouse(id, { address, municipality, social_stratum });
    res.json({ ok: true, message: 'Hogar creado' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creando hogar' });
  }
});

// Obtener todos los hogares
router.get('/home', async (req, res) => {
  try {
    const homes = await svc.getAllHouses();
    res.json(homes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error leyendo hogares' });
  }
});

// Obtener hogar por id
router.get('/home/:id', async (req, res) => {
  try {
    const home = await svc.getHouseById(req.params.id);
    if (!home) return res.status(404).json({ error: 'Hogar no encontrado' });
    res.json(home);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error leyendo hogar' });
  }
});

// Agregar beneficiario
router.post('/home/:id/beneficiaries', async (req, res) => {
  try {
    await svc.addBeneficiary(req.params.id, req.body);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error agregando beneficiario' });
  }
});

// Leer beneficiarios
router.get('/home/:id/beneficiaries', async (req, res) => {
  try {
    const list = await svc.getBeneficiaries(req.params.id);
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error leyendo beneficiarios' });
  }
});

// Agregar programa
router.post('/home/:id/programs', async (req, res) => {
  try {
    await svc.addProgram(req.params.id, req.body);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error agregando programa' });
  }
});

// Leer programas
router.get('/home/:id/programs', async (req, res) => {
  try {
    const list = await svc.getPrograms(req.params.id);
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error leyendo programas' });
  }
});

module.exports = router;
