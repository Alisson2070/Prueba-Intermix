import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CartProvider } from '../../context/CartContext';
import Cart from '../Cart';

const mockCart = [
  { id: 1, name: 'Producto 1', price: 10, quantity: 2 },
  { id: 2, name: 'Producto 2', price: 20, quantity: 1 },
];

const MockCartContext = ({ children }) => (
  <CartProvider>
    {children}
  </CartProvider>
);

describe('Cart', () => {
  it('muestra mensaje cuando el carrito está vacío', () => {
    render(
      <MockCartContext>
        <Cart />
      </MockCartContext>
    );
    expect(screen.getByText(/El carrito está vacío/i)).toBeInTheDocument();
  });

  it('muestra los productos y el total correctamente', () => {
    // Simular el carrito con productos
    window.localStorage.setItem('cart', JSON.stringify(mockCart));
    render(
      <MockCartContext>
        <Cart />
      </MockCartContext>
    );
    expect(screen.getByText(/Producto 1 x2 - \$20/)).toBeInTheDocument();
    expect(screen.getByText(/Producto 2 x1 - \$20/)).toBeInTheDocument();
    expect(screen.getByText(/Total: \$40/)).toBeInTheDocument();
  });

  it('vacía el carrito al hacer clic en el botón', () => {
    window.localStorage.setItem('cart', JSON.stringify(mockCart));
    render(
      <MockCartContext>
        <Cart />
      </MockCartContext>
    );
    fireEvent.click(screen.getByText(/Vaciar carrito/i));
    expect(screen.getByText(/El carrito está vacío/i)).toBeInTheDocument();
  });
});
