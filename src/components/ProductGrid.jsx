import React from 'react';
import { ProductCard } from './ProductCard';

export const ProductGrid = ({ products, onAddProduct }) => {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddProduct={onAddProduct}
        />
      ))}
    </div>
  );
};
