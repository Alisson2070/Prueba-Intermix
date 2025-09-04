
import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';

const ProductItem = ({ product }) => {
  const { addToCart, cart } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const isInCart = cart.some(item => item.id === product.id);

  return (
    <div className="product-item">
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      {product.price && <p>Precio: ${product.price}</p>}
      <button onClick={handleAdd} disabled={added}>
        {added ? '¡Agregado!' : 'Agregar al carrito'}
      </button>
      {isInCart && <div style={{color: '#1976d2', marginTop: '0.5rem'}}>Ya está en el carrito</div>}
    </div>
  );
};

export default ProductItem;
