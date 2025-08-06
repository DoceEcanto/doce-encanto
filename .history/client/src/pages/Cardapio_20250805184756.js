// Dentro do map de produtos, substitua o botão:

import { useCart } from '../contexts/CartContext';

// No início da função Cardapio:
const { addToCart } = useCart();

// No botão de adicionar:
<button 
  onClick={() => addToCart(product)}
  className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition"
>
  Adicionar
</button>