// client/src/admin/pages/EditarProduto.js

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productAPI } from '../../services/api';

const EditarProduto = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: '',
    ingredients: '',
    isFeatured: false
  });
  
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await productAPI.getAllProducts();
      const product = response.data.find(p => p._id === id);
      
      if (product) {
        setFormData({
          name: product.name,
          description: product.description,
          price: product.price.toString(),
          image: product.image,
          category: product.category,
          ingredients: product.ingredients ? product.ingredients.join(', ') : '',
          isFeatured: product.isFeatured || false
        });
      } else {
        setError('Produto não encontrado');
      }
      setLoading(false);
    } catch (err) {
      setError('Erro ao buscar produto');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Preview da imagem
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({ ...prev, image: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!imageFile) return;

    setUploading(true);
    try {
      const token = localStorage.getItem('adminToken');
      // Aqui você implementaria o upload real
      // Por enquanto vamos simular
      setTimeout(() => {
        setUploading(false);
        alert('Upload simulado - em produção, a imagem seria enviada para o servidor');
      }, 1000);
    } catch (err) {
      setError('Erro ao fazer upload: ' + err.message);
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      // Converter preço para número
      const price = parseFloat(formData.price.replace(',', '.'));
      
      // Converter ingredientes para array
      const ingredients = formData.ingredients
        .split(',')
        .map(item => item.trim())
        .filter(item => item !== '');

      const productData = {
        ...formData,
        price,
        ingredients
      };

      await productAPI.updateProduct(id, productData);
      navigate('/admin/produtos');
    } catch (err) {
      setError('Erro ao salvar produto: ' + (err.response?.data?.message || err.message));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-pink-500">Carregando produto...</div>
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
            onClick={() => navigate('/admin/produtos')}
            className="mt-4 bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition"
          >
            Voltar para Produtos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Editar Produto</h1>
      
      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 mb-2">Nome *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">Categoria *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              >
                <option value="">Selecione uma categoria</option>
                <option value="Bolos">Bolos</option>
                <option value="Cupcakes">Cupcakes</option>
                <option value="Tortas">Tortas</option>
                <option value="Doces">Doces</option>
                <option value="Salgados">Salgados</option>
                <option value="Bebidas">Bebidas</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Descrição *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
            ></textarea>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 mb-2">Preço (R$) *</label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0,00"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">Imagem do Produto</label>
              <div className="flex items-center space-x-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="flex-1"
                />
                {imageFile && (
                  <button
                    type="button"
                    onClick={handleUpload}
                    disabled={uploading}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
                  >
                    {uploading ? 'Enviando...' : 'Upload'}
                  </button>
                )}
              </div>
              
              {formData.image && (
                <div className="mt-2">
                  <img 
                    src={formData.image} 
                    alt="Preview" 
                    className="w-24 h-24 object-cover rounded"
                  />
                </div>
              )}
            </div>
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Ingredientes (separados por vírgula)</label>
            <input
              type="text"
              name="ingredients"
              value={formData.ingredients}
              onChange={handleChange}
              placeholder="farinha, ovos, açúcar..."
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
          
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
              Produto em destaque
            </label>
          </div>
          
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => navigate('/admin/produtos')}
              className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-pink-500 text-white px-6 py-2 rounded hover:bg-pink-600 transition disabled:opacity-50"
            >
              {saving ? 'Salvando...' : 'Salvar Produto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditarProduto;