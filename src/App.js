import React, { useState } from 'react';
import './style.css';

import { products } from './data/products';
import { Hero, ProductGrid, SelectedProduct } from './components';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const addProduct = (product) => {
    console.log('Product add:', product.title);
    setSelectedProduct(product.title);
  };

  return (
    <div className="app">
      <Hero />

      <SelectedProduct selectedProduct={selectedProduct} />

      <ProductGrid products={products} onAddProduct={addProduct} />
    </div>
  );
}
