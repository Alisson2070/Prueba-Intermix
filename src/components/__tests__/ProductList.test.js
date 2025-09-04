import React from 'react';
import { render, screen } from '@testing-library/react';
import ProductList from '../ProductList';
import { CartProvider } from '../../context/CartContext';
import products from '../../data/products';

describe('ProductList', () => {
  it('muestra todos los productos', () => {
    render(
      <CartProvider>
        <ProductList />
      </CartProvider>
    );
    products.forEach(product => {
      expect(screen.getByText(product.name)).toBeInTheDocument();
    });
  });
});
