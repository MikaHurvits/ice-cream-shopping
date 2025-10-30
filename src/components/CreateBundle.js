import React, { useState } from 'react';
import { useProducts } from '../context/ProductsContext';
import './CreateBundle.css';

const CreateBundle = ({ onClose }) => {
  const [title, setTitle] = useState('');
  const [selectedFlavors, setSelectedFlavors] = useState([]);
  const { createBundle, products } = useProducts(); // Access createBundle and products

  const handleFlavorClick = (productId) => {
    setSelectedFlavors((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || selectedFlavors.length === 0) {
      alert('Please provide a title and select at least one flavor.');
      return;
    }

    await createBundle(title, selectedFlavors); // Use createBundle from context
    setTitle('');
    setSelectedFlavors([]);
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="create-bundle-page">
      <h2>Create New Bundle</h2>
      <form onSubmit={handleSubmit}>
        <div className="flavors-grid">
          {products
            .filter((product) => product.ingredients.length === 0) // Only show standalone flavors
            .map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => handleFlavorClick(product.id)}
                className={`flavor-box ${
                  selectedFlavors.includes(product.id) ? 'selected' : ''
                }`}
              >
                {product.title}
              </button>
            ))}
        </div>
        <label>
          Title:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        <button type="submit">Create Bundle</button>
        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default CreateBundle;