import React, { useEffect, useState } from 'react';
import ProductItem from './ProductItem';

const ProductList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Error al cargar los productos');
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Cargando productos...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="product-list">
      {categories.map(cat => (
        cat.catalogoProd.length > 0 && (
          <div key={cat.caprId} style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#1976d2' }}>{cat.caprNombre}</h3>
            {cat.catalogoProd.map(prod => (
              <ProductItem key={prod.cproId} product={{
                id: prod.cproId,
                name: prod.cproNombre,
                description: prod.cproDescripcion,
                price: prod.cproTipoPrecio ? prod.cproTipoPrecio * 10 : 10,
                image: prod.image || null
              }} />
            ))}
          </div>
        )
      ))}
    </div>
  );
};

export default ProductList;
