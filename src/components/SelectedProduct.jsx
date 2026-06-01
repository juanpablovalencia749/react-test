import React from 'react';

export const SelectedProduct = ({ selectedProduct }) => {
  if (!selectedProduct) return null;

  return (
    <div className="selected">
      Added: <strong>{selectedProduct}</strong>
    </div>
  );
};
