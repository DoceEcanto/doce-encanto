// client/src/admin/pages/EditarPromocao.js

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { promotionAPI, productAPI } from '../../services/api';

const EditarPromocao = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'percentage',
    discountValue: '',
    buyQuantity: '',
    getQuantity: '',
    startDate: '',
    endDate: '',
    appliesTo: 'all',
    categories: [],
    productIds: [],
    promoCode: '',
    maxUses: 0,
    isFeatured: false,
    isActive: true
  });
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();

  const fetchPromotion = useCallback(async () => {
    try {
      const [promotionRes, productsRes] = await Promise.all([
        promotionAPI.getPromotion(id),
        productAPI.getAllProducts()
      ]);
      
      const promotion = promotionRes.data;
      setProducts(productsRes.data);
      
      // Formatando dados para o formulário
      setFormData({
        title: promotion.title || '',
        description: promotion.description || '',
        type: promotion.type || 'percentage',
        discountValue: promotion.discountValue || '',
        buyQuantity: promotion.buyQuantity || '',
        getQuantity: promotion.getQuantity || '',
        startDate: promotion.startDate ? new Date(promotion.startDate).toISOString().split('T')[0] : '',
        endDate: promotion.endDate ? new Date(promotion.endDate).toISOString().split('T')[0] : '',
        appliesTo: promotion.appliesTo || 'all',
        categories: promotion.categories || [],
        productIds: promotion.productIds || [],
        promoCode: promotion.promoCode || '',
        maxUses: promotion.maxUses || 0,
        isFeatured: promotion.isFeatured || false,
        isActive: promotion.isActive !== undefined ? promotion.isActive : true
      });
      
      setLoading(false);
    } catch (err) {
      setError('Erro ao buscar promoção: ' + (err.response?.data?.message || err.message));
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchPromotion();
  }, [fetchPromotion]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCategoryChange = (category, checked) => {
    setFormData(prev => ({
      ...prev,
      categories: checked 
        ? [...prev.categories, category]
        : prev.categories.filter(cat => cat !== category)
    }));
  };

  const handleProductChange = (productId, checked) => {
    setFormData(prev => ({
      ...prev,
      productIds: checked 
        ? [...prev.productIds, productId]
        : prev.productIds.filter(id => id !== productId)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      // Validar campos obrigatórios
      if (!formData.title || !formData.description || !formData.startDate || !formData.endDate) {
        throw new Error('Preencha todos os campos obrigatórios.');
      }

      // Validar datas
      if (new Date(formData.startDate) >= new Date(formData.endDate)) {
        throw new Error('A data de início deve ser anterior à data de término.');
      }

      // Validar campos específicos por tipo
      switch (formData.type) {
        case 'percentage':
        case 'fixed':
          if (!formData.discountValue || formData.discountValue <= 0) {
            throw new Error('Informe um valor de desconto válido.');
          }
          break;
        case 'buyXgetY':
          if (!formData.buyQuantity || !formData.getQuantity || 
              formData.buyQuantity <= 0 || formData.getQuantity <= 0) {
            throw new Error('Informe quantidades válidas para "Leve X, Pague Y".');
          }
          break;
        case 'freeShipping':
          // Não precisa de validação específica
          break;
        default:
          break;
      }

      // Converter valores numéricos
      const promotionData = {
        ...formData,
        discountValue: formData.discountValue ? parseFloat(formData.discountValue) : undefined,
        buyQuantity: formData.buyQuantity ? parseInt(formData.buyQuantity) : undefined,
        getQuantity: formData.getQuantity ? parseInt(formData.getQuantity) : undefined,
        maxUses: parseInt(formData.maxUses) || 0,
        startDate: new Date(formData.startDate),
        endDate: new Date(formData.endDate)
      };

      await promotionAPI.updatePromotion(id, promotionData);
      navigate('/admin/promocoes');
    } catch (err) {
      setError(err.message || 'Erro ao atualizar promoção. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  const getUniqueCategories = () => {
    const categories = [...new Set(products.map(p => p.category))];
    return categories.filter(cat => cat);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-primary">Carregando promoção...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="bg-red-50 text-red-700 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-2">Erro</h2>
          <p>{error}</p>
          <button
            onClick={() => navigate('/admin/promocoes')}
            className="mt-4 bg-primary text-white px-4 py-2 rounded hover:bg-opacity-90 transition"
          >
            Voltar para Promoções
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Editar Promoção</h1>
      
      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informações Básicas */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Informações Básicas</h2>
            
            <div