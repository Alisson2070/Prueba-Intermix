import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CartProvider } from '../../context/CartContext';
import ProductItem from '../ProductItem';

const product = { id: 1, name: 'Producto 1', description: 'Desc', price: 10 };

describe('ProductItem', () => {
  it('muestra la información del producto', () => {
    render(
      <CartProvider>
        <ProductItem product={product} />
      </CartProvider>
    );
    expect(screen.getByText(/Producto 1/)).toBeInTheDocument();
    expect(screen.getByText(/Desc/)).toBeInTheDocument();
    expect(screen.getByText(/Precio: \$10/)).toBeInTheDocument();
  });

  it('agrega el producto al carrito y muestra mensaje', () => {
    render(
      <CartProvider>
        <ProductItem product={product} />
      </CartProvider>
    );
    fireEvent.click(screen.getByText(/Agregar al carrito/i));
    expect(screen.getByText(/¡Agregado!/i)).toBeInTheDocument();
  });
});
