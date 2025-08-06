// server/src/routes/promotionRoutes.js

const express = require('express');
const router = express.Router();
const Promotion = require('../models/Promotion');
const auth = require('../middleware/auth');

// GET - Listar todas as promoções (apenas admin)
router.get('/', auth, async (req, res) => {
  try {
    const { isActive, page = 1, limit = 10 } = req.query;
    const query = {};
    
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }
    
    const promotions = await Promotion.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Promotion.countDocuments(query);
    
    res.json({
      promotions,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET - Obter promoção por ID (apenas admin)
router.get('/:id', auth, async (req, res) => {
  try {
    const promotion = await Promotion.findById(req.params.id);
    
    if (!promotion) {
      return res.status(404).json({ message: 'Promoção não encontrada' });
    }
    
    res.json(promotion);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - Criar nova promoção (apenas admin)
router.post('/', auth, async (req, res) => {
  try {
    const promotion = new Promotion(req.body);
    await promotion.save();
    res.status(201).json(promotion);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT - Atualizar promoção (apenas admin)
router.put('/:id', auth, async (req, res) => {
  try {
    const promotion = await Promotion.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!promotion) {
      return res.status(404).json({ message: 'Promoção não encontrada' });
    }
    
    res.json(promotion);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Deletar promoção (apenas admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const promotion = await Promotion.findByIdAndDelete(req.params.id);
    
    if (!promotion) {
      return res.status(404).json({ message: 'Promoção não encontrada' });
    }
    
    res.json({ message: 'Promoção deletada com sucesso' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET - Promoções ativas para o site público
router.get('/active/public', async (req, res) => {
  try {
    const now = new Date();
    const promotions = await Promotion.find({
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    }).sort({ isFeatured: -1, createdAt: -1 });
    
    res.json(promotions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;