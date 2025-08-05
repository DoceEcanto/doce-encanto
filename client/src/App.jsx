import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [dados, setDados] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fazer requisição para o backend
    fetch('/api/teste')
      .then(res => res.json())
      .then(data => {
        setDados(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Erro:', err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-amber-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-pink-600 mb-4">Doce Encanto</h1>
        <p className="text-gray-600 mb-6">Sistema de Vendas Online</p>
        
        {loading ? (
          <div className="text-amber-600">.Carregando...</div>
        ) : (
          <div className="bg-pink-50 rounded-lg p-4">
            <p className="text-green-600 font-semibold">{dados.mensagem}</p>
            <p className="text-gray-500 text-sm mt-2">{dados.data}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App