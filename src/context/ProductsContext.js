import React, { createContext, useContext, useState, useEffect } from "react";
import {
  getAllFlavorsAndBundles,
  createFlavorOrBundle,
  toggleFlavorOrBundleInStock,
} from "../server"; // Import necessary functions from server.js

/**
 * ProductsContext:
 * This context provides a centralized way to manage and share the list of products
 * and the functions to update them (`setProducts`, `createFlavor`, `createBundle`, etc.)
 * across the application.
 * 
 * Why use Context here?
 * - **Global State Management**: The list of products (`products`) is a shared resource
 *   that multiple components (e.g., Products, CreateFlavor, CreateBundle) need to access
 *   and update. Instead of passing `products` and `setProducts` as props through multiple
 *   levels of components, the context allows us to share this state globally.
 * - **Simplifies Prop Drilling**: Without context, every component that needs access to
 *   `products` would require the parent to pass it down as a prop. This can quickly become
 *   unmanageable in larger applications.
 * - **Reusability**: Any component can use the `useProducts` hook to access or update
 *   the `products` state without being tightly coupled to the parent component.
 */

const ProductsContext = createContext({
  products: [],
  setProducts: () => {},
  createFlavor: () => {},
  createBundle: () => {},
  toggleInStock: () => {},
});

/**
 * ProductsProvider:
 * This component wraps the application (or parts of it) and provides the `products`
 * and related functions to all child components via the ProductsContext.
 */
export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  // Fetch all products (flavors and bundles) on initial load
  useEffect(() => {
    async function fetchProducts() {
      try {
        const fetchedProducts = await getAllFlavorsAndBundles();
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    }
    fetchProducts();
  }, []);

  // Function to create a new flavor or bundle
  const createFlavorOrBundleHandler = async (title, ingredients = []) => {
    try {
      const newProduct = await createFlavorOrBundle(title, ingredients);
      setProducts((prevProducts) => [...prevProducts, newProduct]);
    } catch (error) {
      console.error("Failed to create flavor or bundle:", error);
    }
  };

  // Function to toggle the in-stock status of a flavor or bundle
  const toggleInStockHandler = async (productId) => {
    try {
      const updatedProduct = await toggleFlavorOrBundleInStock(productId);
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === productId ? updatedProduct : product
        )
      );
    } catch (error) {
      console.error("Failed to toggle in-stock status:", error);
    }
  };

  return (
    <ProductsContext.Provider
      value={{
        products,
        setProducts,
        createFlavor: (title) => createFlavorOrBundleHandler(title),
        createBundle: (title, ingredients) =>
          createFlavorOrBundleHandler(title, ingredients),
        toggleInStock: toggleInStockHandler,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

/**
 * useProducts:
 * A custom hook that allows components to access the `products` and related functions
 * provided by the ProductsContext.
 * 
 * Example Usage:
 * const { products, createFlavor, createBundle, toggleInStock } = useProducts();
 */
export const useProducts = () => useContext(ProductsContext);


// the context is responsible for managing the global state of products. This ensures that the products are fetched once and shared across all components that need them.