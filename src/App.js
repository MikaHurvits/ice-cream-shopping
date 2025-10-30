import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Sidebar from './components/SideBar';
import Products from './components/Products';
import CreateFlavor from './components/CreateFlavor';
import CreateBundle from './components/CreateBundle';
import { ProductsProvider } from './context/ProductsContext';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Sidebar visibility state
  const [selectedOption, setSelectedOption] = useState('products'); // Default view is Products

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev); // Toggle sidebar visibility
  };

  const renderContent = () => {
    if (selectedOption === 'products') {
      return <Products />;
    } else if (selectedOption === 'create-flavor') {
      return <CreateFlavor onClose={() => setSelectedOption('products')} />;
    } else if (selectedOption === 'create-bundle') {
      return <CreateBundle onClose={() => setSelectedOption('products')} />;
    }
    return <div>Select an option from the sidebar.</div>;
  };

  return (
    <ProductsProvider>
      <div className="App">
        <Header onToggleSidebar={toggleSidebar} />
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onSelectOption={setSelectedOption}
        />
        <div className="main-content">{renderContent()}</div>
      </div>
    </ProductsProvider>
  );
}

export default App;



// manages the sidebar
// The ProductsContext handles all product-related state and actions, ensuring consistency across the app.
