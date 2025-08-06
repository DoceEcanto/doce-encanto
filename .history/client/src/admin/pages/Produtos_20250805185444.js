// client/src/admin/pages/Produtos.js

import React, { useState, useEffect } from 'react';
import { productAPI } from '../../services/api';
import { Link } from 'react-router-dom';

const AdminProdutos = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAllProducts();
      setProducts(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Erro ao buscar produtos:', err);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja deletar este produto?')) {
      try {
        await productAPI.deleteProduct(id);
        fetchProducts(); // Recarregar lista
      } catch (err) {
        alert('Erro ao deletar produto');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-pink-500">Carregando produtos...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Produtos</h1>
        <Link
          to="/admin/produtos/novo"
          className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition"
        >
          + Novo Produto
        </Link>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4">Produto</th>
                <th className="text-left py-3 px-4">Categoria</th>
                <th className="text-left py-3 px-4">Preço</th>
                <th className="text-left py-3 px-4">Destaque</th>
                <th className="text-left py-3 px-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-b">
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <img
                        src={product.image || "https://via.placeholder.com/40"}
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded mr-3"
                      />
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{product.category}</td>
                  <td className="py-3 px-4">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </td>
                  <td className="py-3 px-4">
                    {product.isFeatured ? (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                        Sim
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                        Não
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <Link
                        to={`/admin/produtos/editar/${product._id}`}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        Editar
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Deletar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProdutos;