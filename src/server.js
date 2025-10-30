import { products } from "./products"; 
import { v4 as uuidv4 } from 'uuid';


// Utility function to create a deep copy
const getDeepCopy = (obj) => JSON.parse(JSON.stringify(obj));

// Mock backend functions

// Get all flavors and bundles
export const getAllFlavorsAndBundles = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(getDeepCopy(products));
        }, 1000);
    });
};

// Get a flavor or bundle by ID
export const getFlavorOrBundleById = async (id) => {
    const product = products.find((product) => product.id === id);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(getDeepCopy(product));
        }, 1000);
    });
};

// Create a new flavor or bundle
export const createFlavorOrBundle = async (title, ingredients = []) => {
    const newProduct = {
        id: uuidv4(), // Generate a unique ID
        title,
        in_stock: true,
        ingredients,
    };
    products.push(newProduct);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(newProduct);
        }, 1000);
    });
};

// Toggle flavor or bundle in stock
export const toggleFlavorOrBundleInStock = async (id) => {
    const product = await getFlavorOrBundleById(id);
    if (!product) {
        return null;
    }
    product.in_stock = !product.in_stock;
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(product);
        }, 1000);
    });
};

// Get all standalone flavors (flavors without bundles)
export const getAllStandaloneFlavors = async () => {
    const standaloneFlavors = products.filter((product) => product.ingredients.length === 0);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(getDeepCopy(standaloneFlavors));
        }, 1000);
    });
};

// Export mock backend as DB
export const DB = {
    getAllFlavorsAndBundles,
    getFlavorOrBundleById,
    createFlavorOrBundle,
    toggleFlavorOrBundleInStock,
    getAllStandaloneFlavors,
};
