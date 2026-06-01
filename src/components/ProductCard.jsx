import React from 'react';

export const ProductCard = ({ product, onAddProduct }) => {
  return (
    <article className="card">
      <div className="cardImageWrap">
        <span className="badge">{product.badge}</span>
        <img className="cardImage" src={product.image} alt={product.title} />
      </div>

      <div className="cardBody">
        <h2 className="cardTitle">{product.title}</h2>
        <p className="cardDescription">{product.description}</p>

        <button className="cardButton" onClick={() => onAddProduct(product)}>
          Add Product
        </button>
      </div>
    </article>
  );
};
