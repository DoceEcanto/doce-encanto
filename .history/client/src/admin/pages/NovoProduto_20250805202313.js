// client/src/admin/pages/NovoProduto.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../../services/api';
import { uploadService } from '../../services/uploadService';

const NovoProduto = () => {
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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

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
      const result = await uploadService.uploadImage(imageFile, token);
      setFormData(prev => ({ ...prev, image: result.url }));
      setUploading(false);
    } catch (err) {
      setError('Erro ao fazer upload: ' + err.message);
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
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

      await productAPI.createProduct(productData);
      navigate('/admin/produtos');
    } catch (err) {
      setError('Erro ao salvar produto: ' + (err.response?.data?.message || err.message));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Novo Produto</h1>
      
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
              disabled={loading}
              className="bg-pink-500 text-white px-6 py-2 rounded hover:bg-pink-600 transition disabled:opacity-50"
            >
              {loading ? 'Salvando...' : 'Salvar Produto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NovoProduto;