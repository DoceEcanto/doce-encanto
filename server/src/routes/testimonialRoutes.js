// server/src/routes/testimonialRoutes.js

const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');
const auth = require('../middleware/auth');

// POST - Criar novo depoimento (público)
router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, comment, rating } = req.body;
    
    // Validar campos obrigatórios
    if (!customerName || !customerEmail || !comment || !rating) {
      return res.status(400).json({ message: 'Todos os campos são obrigatórios' });
    }
    
    // Validar rating
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Avaliação deve ser entre 1 e 5 estrelas' });
    }
    
    // Criar depoimento (inicialmente pendente)
    const testimonial = new Testimonial({
      customerName,
      customerEmail,
      comment,
      rating
    });
    
    await testimonial.save();
    
    // Enviar notificação para a loja (opcional)
    console.log('📥 Novo depoimento recebido:', testimonial._id);
    
    res.status(201).json({
      message: 'Depoimento enviado com sucesso! Será publicado após aprovação.',
      testimonial: {
        _id: testimonial._id,
        customerName: testimonial.customerName,
        comment: testimonial.comment,
        rating: testimonial.rating,
        createdAt: testimonial.createdAt
      }
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET - Listar depoimentos aprovados (público)
router.get('/approved', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const testimonials = await Testimonial.find({ status: 'approved' })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Testimonial.countDocuments({ status: 'approved' });
    
    res.json({
      testimonials,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET - Listar todos os depoimentos (apenas admin)
router.get('/', auth, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = status ? { status } : {};
    
    const testimonials = await Testimonial.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Testimonial.countDocuments(query);
    
    res.json({
      testimonials,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT - Atualizar status do depoimento (apenas admin)
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status, internalNotes } = req.body;
    
    // Validar status
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Status inválido' });
    }
    
    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { 
        status,
        internalNotes,
        ...(status === 'approved' && { approvedAt: new Date() })
      },
      { new: true }
    );
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Depoimento não encontrado' });
    }
    
    res.json({
      message: `Depoimento ${status === 'approved' ? 'aprovado' : 'rejeitado'} com sucesso`,
      testimonial
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET - Obter depoimento por ID (apenas admin)
router.get('/:id', auth, async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Depoimento não encontrado' });
    }
    
    res.json(testimonial);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE - Deletar depoimento (apenas admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Depoimento não encontrado' });
    }
    
    res.json({ message: 'Depoimento deletado com sucesso' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;