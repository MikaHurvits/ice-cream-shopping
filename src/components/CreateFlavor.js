import React, { useState } from 'react';
import { useProducts } from '../context/ProductsContext';
import './CreateFlavor.css';


const CreateFlavor = ({ onClose }) => {
  const [title, setTitle] = useState('');
  const { createFlavor } = useProducts(); // Access the createFlavor function

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Please provide a valid flavor title.');
      return;
    }

    await createFlavor(title); // Use the createFlavor function from context
    setTitle('');
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="create-flavor-page">
      <h2>Create New Flavor</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Title:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        <button type="submit">Submit</button>
        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default CreateFlavor;
