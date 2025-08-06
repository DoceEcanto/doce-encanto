// server/src/routes/configRoutes.js

const express = require('express');
const router = express.Router();
const StoreConfig = require('../models/StoreConfig');
const auth = require('../middleware/auth');

// GET - Obter configurações (pública)
router.get('/', async (req, res) => {
  try {
    const config = await StoreConfig.getConfig();
    res.json(config);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT - Atualizar configurações (apenas admin)
router.put('/', auth, async (req, res) => {
  try {
    const config = await StoreConfig.getConfig();
    Object.assign(config, req.body);
    config.updatedAt = Date.now();
    await config.save();
    res.json(config);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;