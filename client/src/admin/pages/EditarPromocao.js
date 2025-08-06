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
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Título *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Ex: Promoção de Natal"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Código Promocional</label>
                <input
                  type="text"
                  name="promoCode"
                  value={formData.promoCode}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Ex: NATAL2024"
                />
              </div>
            </div>
            
            <div className="mt-4">
                <label className="block text-gray-700 mb-2">Descrição *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Descreva a promoção..."
                  required
                ></textarea>
              </div>
          </div>
          
          {/* Tipo de Promoção */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Tipo de Promoção</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition ${formData.type === 'percentage' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-200'}`}
                onClick={() => setFormData(prev => ({ ...prev, type: 'percentage' }))}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${formData.type === 'percentage' ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                    {formData.type === 'percentage' && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Porcentagem</h3>
                    <p className="text-gray-600 text-sm">Ex: 20% de desconto</p>
                  </div>
                </div>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition ${formData.type === 'fixed' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-200'}`}
                onClick={() => setFormData(prev => ({ ...prev, type: 'fixed' }))}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${formData.type === 'fixed' ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                    {formData.type === 'fixed' && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Valor Fixo</h3>
                    <p className="text-gray-600 text-sm">Ex: R$ 10,00 de desconto</p>
                  </div>
                </div>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition ${formData.type === 'buyXgetY' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-200'}`}
                onClick={() => setFormData(prev => ({ ...prev, type: 'buyXgetY' }))}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${formData.type === 'buyXgetY' ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                    {formData.type === 'buyXgetY' && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Leve X, Pague Y</h3>
                    <p className="text-gray-600 text-sm">Ex: Leve 3, pague 2</p>
                  </div>
                </div>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition ${formData.type === 'freeShipping' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-200'}`}
                onClick={() => setFormData(prev => ({ ...prev, type: 'freeShipping' }))}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${formData.type === 'freeShipping' ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                    {formData.type === 'freeShipping' && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Frete Grátis</h3>
                    <p className="text-gray-600 text-sm">Frete grátis na compra</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Campos específicos por tipo */}
            {formData.type === 'percentage' && (
              <div className="mt-4">
                <label className="block text-gray-700 mb-2">Percentual de Desconto (%) *</label>
                <input
                  type="number"
                  name="discountValue"
                  value={formData.discountValue}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  step="0.1"
                  className="w-full md:w-32 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="20"
                />
              </div>
            )}
            
            {formData.type === 'fixed' && (
              <div className="mt-4">
                <label className="block text-gray-700 mb-2">Valor de Desconto (R$) *</label>
                <input
                  type="number"
                  name="discountValue"
                  value={formData.discountValue}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  className="w-full md:w-32 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="10.00"
                />
              </div>
            )}
            
            {formData.type === 'buyXgetY' && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Leve (quantidade) *</label>
                  <input
                    type="number"
                    name="buyQuantity"
                    value={formData.buyQuantity}
                    onChange={handleChange}
                    min="1"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="3"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Pague (quantidade) *</label>
                  <input
                    type="number"
                    name="getQuantity"
                    value={formData.getQuantity}
                    onChange={handleChange}
                    min="1"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="2"
                  />
                </div>
              </div>
            )}
          </div>
          
          {/* Período da Promoção */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Período da Promoção</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Data de Início *</label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Data de Término *</label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          </div>
          
          {/* Aplicação da Promoção */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Aplicação da Promoção</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-3">Aplicar a:</label>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="applies-all"
                      name="appliesTo"
                      value="all"
                      checked={formData.appliesTo === 'all'}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <label htmlFor="applies-all" className="text-gray-700">Todos os produtos</label>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="applies-category"
                      name="appliesTo"
                      value="category"
                      checked={formData.appliesTo === 'category'}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <label htmlFor="applies-category" className="text-gray-700">Categorias específicas</label>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="applies-specific"
                      name="appliesTo"
                      value="specific"
                      checked={formData.appliesTo === 'specific'}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <label htmlFor="applies-specific" className="text-gray-700">Produtos específicos</label>
                  </div>
                </div>
              </div>
              
              {formData.appliesTo === 'category' && (
                <div>
                  <label className="block text-gray-700 mb-3">Selecione as categorias:</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {getUniqueCategories().map(category => (
                      <div key={category} className="flex items-center">
                        <input
                          type="checkbox"
                          id={`category-${category}`}
                          value={category}
                          checked={formData.categories.includes(category)}
                          onChange={(e) => handleCategoryChange(category, e.target.checked)}
                          className="mr-2"
                        />
                        <label htmlFor={`category-${category}`} className="text-gray-700 text-sm">
                          {category}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {formData.appliesTo === 'specific' && (
                <div>
                  <label className="block text-gray-700 mb-3">Selecione os produtos:</label>
                  <div className="max-h-60 overflow-y-auto border border-gray-200 rounded p-3">
                    {products.map(product => (
                      <div key={product._id} className="flex items-center mb-2">
                        <input
                          type="checkbox"
                          id={`product-${product._id}`}
                          value={product._id}
                          checked={formData.productIds.includes(product._id)}
                          onChange={(e) => handleProductChange(product._id, e.target.checked)}
                          className="mr-2"
                        />
                        <label htmlFor={`product-${product._id}`} className="text-gray-700 text-sm">
                          {product.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Configurações Adicionais */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Configurações Adicionais</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Limite de Usos</label>
                <input
                  type="number"
                  name="maxUses"
                  value={formData.maxUses}
                  onChange={handleChange}
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="0 para ilimitado"
                />
                <p className="text-gray-500 text-sm mt-1">0 = ilimitado</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="isFeatured"
                    checked={formData.isFeatured}
                    onChange={handleChange}
                    id="featured"
                    className="mr-2"
                  />
                  <label htmlFor="featured" className="text-gray-700">
                    Destacar promoção
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleChange}
                    id="active"
                    className="mr-2"
                  />
                  <label htmlFor="active" className="text-gray-700">
                    Promoção ativa
                  </label>
                </div>
              </div>
            </div>
          </div>
          
          {/* Botões de Ação */}
          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/admin/promocoes')}
              className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-primary text-white px-6 py-2 rounded hover:bg-opacity-90 transition disabled:opacity-50"
            >
              {saving ? 'Salvando...' : 'Salvar Promoção'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditarPromocao;